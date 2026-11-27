import { CircleMeetingAgenda, CircleResource, DialogueCircle } from '../types';
import { INITIAL_CIRCLE_AGENDAS, getCircleDefaultAgenda } from '../data/circleAgendaData';
import { INITIAL_RESOURCES } from '../data/circleResourceData';

export interface ExportedCircleDataPackage {
  exportVersion: string;
  exportedAt: string;
  source: string;
  metadata: {
    id: string;
    name: string;
    city: string;
    country: string;
    region: string;
    format: DialogueCircle['format'];
    topic: string;
    description: string;
    membersCount: number;
    maxMembers: number;
    languages: string[];
    contactPerson: string;
    coordinates?: { lat: number; lng: number };
    indigenousSystem?: string;
    gadaaIndicators?: DialogueCircle['gadaaIndicators'];
    localLanguagePlaceholders?: DialogueCircle['localLanguagePlaceholders'];
  };
  meetingSchedule: {
    cadence: string;
    upcomingMeetingDate: string;
    themeTitle: string;
    templateName: string;
    groundingNorms: string;
    discussionPoints: {
      id: string;
      title: string;
      category: string;
      durationMinutes: number;
      status: string;
      suggestedBy: string;
      description: string;
    }[];
  };
  resources: {
    id: string;
    title: string;
    author: string;
    organization?: string;
    format: string;
    category: string;
    publishedYear: string;
    description: string;
    keyTakeaways: string[];
    tags: string[];
    linkUrl: string;
    downloadUrl?: string;
    externalUrl?: string;
    scope: 'circle-specific' | 'shared-global';
  }[];
}

export function buildCircleDataPackage(circle: DialogueCircle): ExportedCircleDataPackage {
  // 1. Resolve up-to-date meeting schedule & agenda
  let agenda: CircleMeetingAgenda | null = null;
  try {
    const savedAgenda = localStorage.getItem(`shared_future_agenda_${circle.id}`);
    if (savedAgenda) {
      agenda = JSON.parse(savedAgenda);
    }
  } catch {
    // ignore invalid localStorage data
  }
  if (!agenda) {
    agenda =
      INITIAL_CIRCLE_AGENDAS[circle.id] ||
      getCircleDefaultAgenda(
        circle.id,
        circle.name,
        circle.meetingTime,
        circle.topic,
        circle.contactPerson
      );
  }

  // 2. Resolve circle-specific and topic-relevant resource links
  let allResources: CircleResource[] = INITIAL_RESOURCES;
  try {
    const savedResources = localStorage.getItem('shared_future_resource_library');
    if (savedResources) {
      const parsed = JSON.parse(savedResources);
      if (Array.isArray(parsed) && parsed.length > 0) {
        allResources = parsed;
      }
    }
  } catch {
    // fallback to INITIAL_RESOURCES
  }

  const topicWords = circle.topic
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 3);

  const matchedResources = allResources.filter((res) => {
    if (res.circleId === circle.id) return true;
    const haystack = `${res.category} ${res.title} ${res.description} ${res.tags.join(' ')}`.toLowerCase();
    return topicWords.some((word) => haystack.includes(word));
  });

  const selectedResources = (matchedResources.length > 0 ? matchedResources : allResources.slice(0, 3)).slice(0, 12);

  return {
    exportVersion: '1.0',
    exportedAt: new Date().toISOString(),
    source: 'The Shared Future Project — Dialogue Circles Network',
    metadata: {
      id: circle.id,
      name: circle.name,
      city: circle.city,
      country: circle.country,
      region: circle.region,
      format: circle.format,
      topic: circle.topic,
      description: circle.description,
      membersCount: circle.membersCount,
      maxMembers: circle.maxMembers,
      languages: circle.languages,
      contactPerson: circle.contactPerson,
      ...(circle.coordinates ? { coordinates: circle.coordinates } : {}),
      ...(circle.indigenousSystem ? { indigenousSystem: circle.indigenousSystem } : {}),
      ...(circle.gadaaIndicators ? { gadaaIndicators: circle.gadaaIndicators } : {}),
      ...(circle.localLanguagePlaceholders ? { localLanguagePlaceholders: circle.localLanguagePlaceholders } : {}),
    },
    meetingSchedule: {
      cadence: circle.meetingTime,
      upcomingMeetingDate: agenda.upcomingMeetingDate,
      themeTitle: agenda.themeTitle,
      templateName: agenda.templateName,
      groundingNorms: agenda.groundingNorms,
      discussionPoints: agenda.discussionPoints.map((pt) => ({
        id: pt.id,
        title: pt.title,
        category: pt.category,
        durationMinutes: pt.durationMinutes,
        status: pt.status,
        suggestedBy: pt.suggestedBy,
        description: pt.description,
      })),
    },
    resources: selectedResources.map((res) => ({
      id: res.id,
      title: res.title,
      author: res.author,
      ...(res.organization ? { organization: res.organization } : {}),
      format: res.format,
      category: res.category,
      publishedYear: res.publishedYear,
      description: res.description,
      keyTakeaways: res.keyTakeaways,
      tags: res.tags,
      linkUrl: res.externalUrl || res.downloadUrl || `https://sharedfuture.org/circles/${circle.id}/resources/${res.id}`,
      ...(res.downloadUrl ? { downloadUrl: res.downloadUrl } : {}),
      ...(res.externalUrl ? { externalUrl: res.externalUrl } : {}),
      scope: res.circleId === circle.id ? 'circle-specific' : 'shared-global',
    })),
  };
}

export function exportCircleDataToJSON(circle: DialogueCircle): ExportedCircleDataPackage {
  const pkg = buildCircleDataPackage(circle);
  const jsonContent = JSON.stringify(pkg, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  const safeName = circle.name.replace(/[^a-zA-Z0-9_-]/g, '_');
  anchor.setAttribute('download', `${safeName}_Circle_Data.json`);
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
  return pkg;
}
