import { CircleMember, DialogueCircle } from '../types';
import { INITIAL_CIRCLE_MEMBERS, getCircleDefaultMembers } from '../data/circleMembersData';

export interface IcebreakerResult {
  icebreaker: string;
  starterQuestions: string[];
  sharedConnectionNote: string;
  suggestedActivity: string;
}

export interface CircleCoffeeMatchSummary {
  availableCount: number;
  matchedMembersCount: number;
  sharedInterests: string[];
  bestMatchName: string | null;
  bestMatchRole: string | null;
}

export function getCircleCoffeeMatchSummary(circle: DialogueCircle): CircleCoffeeMatchSummary {
  let members: CircleMember[] = [];

  try {
    const saved = localStorage.getItem(`shared_future_members_${circle.id}`);
    if (saved) {
      members = JSON.parse(saved);
    }
  } catch {
    // ignore storage parse error
  }

  if (!Array.isArray(members) || members.length === 0) {
    members =
      INITIAL_CIRCLE_MEMBERS[circle.id] ||
      getCircleDefaultMembers(circle.id, circle.contactPerson, circle.topic, circle.city);
  }

  let userInterests: string[] = [];
  const selfInCircle = members.find((m) => m.isSelf);
  if (selfInCircle?.interests?.length) {
    userInterests = selfInCircle.interests;
  } else {
    try {
      const selfSaved = localStorage.getItem('shared_future_my_circle_profile');
      if (selfSaved) {
        const parsedSelf = JSON.parse(selfSaved);
        if (Array.isArray(parsedSelf?.interests) && parsedSelf.interests.length > 0) {
          userInterests = parsedSelf.interests;
        }
      }
    } catch {
      // ignore
    }
  }

  if (userInterests.length === 0) {
    userInterests = [circle.topic, 'Restorative Justice', 'Cross-Border Diplomacy', 'Water Stewardship', 'Renewable Energy'];
  }

  const peerCandidates = members.filter((m) => !m.isSelf && m.virtualCoffeeAvailable !== false);

  const normalize = (val: string) => val.toLowerCase().trim();
  const sharesInterest = (a: string, b: string) => {
    const na = normalize(a);
    const nb = normalize(b);
    if (!na || !nb) return false;
    if (na.includes(nb) || nb.includes(na)) return true;
    const wordsA = na.split(/[\s&,/]+/).filter((w) => w.length > 3);
    const wordsB = nb.split(/[\s&,/]+/).filter((w) => w.length > 3);
    return wordsA.some((w) => wordsB.includes(w));
  };

  let matchedMembersCount = 0;
  let bestMatch: { member: CircleMember; score: number } | null = null;
  const sharedInterestSet = new Set<string>();

  for (const peer of peerCandidates) {
    const peerShared: string[] = [];
    for (const interest of peer.interests || []) {
      if (userInterests.some((ui) => sharesInterest(interest, ui))) {
        peerShared.push(interest);
        sharedInterestSet.add(interest);
      }
    }
    if (peerShared.length > 0) {
      matchedMembersCount += 1;
      if (!bestMatch || peerShared.length > bestMatch.score) {
        bestMatch = { member: peer, score: peerShared.length };
      }
    }
  }

  // Fallback to common peer-to-peer shared interests within the circle when user has niche interests
  if (sharedInterestSet.size === 0 && peerCandidates.length >= 2) {
    const freqMap = new Map<string, number>();
    for (const peer of peerCandidates) {
      for (const interest of peer.interests || []) {
        freqMap.set(interest, (freqMap.get(interest) || 0) + 1);
      }
    }
    for (const [interest, count] of freqMap.entries()) {
      if (count >= 2) {
        sharedInterestSet.add(interest);
      }
    }
    if (sharedInterestSet.size === 0 && peerCandidates[0]?.interests?.[0]) {
      sharedInterestSet.add(peerCandidates[0].interests[0]);
    }
  }

  return {
    availableCount: peerCandidates.length,
    matchedMembersCount: matchedMembersCount > 0 ? matchedMembersCount : peerCandidates.length > 0 ? 1 : 0,
    sharedInterests: Array.from(sharedInterestSet).slice(0, 2),
    bestMatchName: bestMatch?.member.name || peerCandidates[0]?.name || null,
    bestMatchRole: bestMatch?.member.role || peerCandidates[0]?.role || null,
  };
}

export async function generateAIIcebreaker(
  memberA: CircleMember,
  memberB: CircleMember,
  circleName: string,
  circleTopic: string
): Promise<IcebreakerResult> {
  const sharedInterests = memberA.interests.filter(item =>
    memberB.interests.some(
      bItem =>
        bItem.toLowerCase().includes(item.toLowerCase()) ||
        item.toLowerCase().includes(bItem.toLowerCase())
    )
  );

  const fallbackShared =
    sharedInterests.length > 0
      ? sharedInterests.join(', ')
      : `${memberA.interests[0] || 'Community Building'} & ${memberB.interests[0] || 'Dialogue'}`;

  try {
    const response = await fetch('/api/gemini/icebreaker', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        memberA,
        memberB,
        circleName,
        circleTopic,
      }),
    });

    if (response.ok) {
      const parsed = await response.json();
      if (parsed.icebreaker && Array.isArray(parsed.starterQuestions)) {
        return {
          icebreaker: parsed.icebreaker,
          starterQuestions: parsed.starterQuestions,
          sharedConnectionNote:
            parsed.sharedConnectionNote ||
            `Connecting ${memberA.name} (${memberA.role}) and ${memberB.name} (${memberB.role}) around ${fallbackShared}.`,
          suggestedActivity:
            parsed.suggestedActivity ||
            'Take a 60-second silent sip of your tea or coffee while contemplating what brings you hope this week.',
        };
      }
    }
  } catch (err) {
    console.warn('Server AI icebreaker endpoint unavailable, using generative fallback:', err);
  }

  // Resilient, intelligent dynamic fallback generator
  const connectionHighlight =
    sharedInterests.length > 0
      ? `You both share a deep commitment to ${sharedInterests.slice(0, 2).join(' and ')}.`
      : `With ${memberA.name}'s perspective as a ${memberA.role} and ${memberB.name}'s experience as a ${memberB.role}, you bring complementary superpowers to ${circleTopic}.`;

  const dynamicQuestions = [
    `"${memberA.name} and ${memberB.name}, what is a personal story or early memory that made you care so passionately about ${memberA.interests[0] || circleTopic}?"`,
    `"Looking at your roles as ${memberA.role} and ${memberB.role}, what is an unspoken obstacle you've both noticed in building community trust that rarely gets talked about?"`,
    `"If our circle could accomplish one concrete, positive-sum project together over the next 6 months, what would you most love to co-create?"`,
  ];

  return {
    icebreaker: `☕ "Pour your favorite warm beverage! Grab your mug, take a breath, and leave titles at the door: today is about two human beings finding common ground in a fragmented world."`,
    starterQuestions: dynamicQuestions,
    sharedConnectionNote: connectionHighlight,
    suggestedActivity: `Show & Tell: Each person takes 45 seconds to hold up an object on their desk or in their room that tells a story about who they are.`,
  };
}
