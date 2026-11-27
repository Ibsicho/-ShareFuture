import { AgendaCategory } from '../types';

export interface ExtractedActionItem {
  action: string;
  owner: string;
  timeframe: string;
  category: AgendaCategory;
}

export interface TranscriptSummaryResult {
  sessionTitle: string;
  summaryOverview: string;
  highlights: string[];
  actionItems: ExtractedActionItem[];
  consensusThemes: string[];
}

export async function summarizeMeetingTranscript(params: {
  transcriptText: string;
  fileName?: string;
  circleName: string;
  circleTopic: string;
  indigenousSystem?: string;
}): Promise<TranscriptSummaryResult> {
  const response = await fetch('/api/gemini/summarize-transcript', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data?.error || `Transcript analysis failed with status ${response.status}.`
    );
  }

  return {
    sessionTitle: data.sessionTitle || `${params.circleName} Session Summary`,
    summaryOverview: data.summaryOverview || '',
    highlights: Array.isArray(data.highlights) ? data.highlights : [],
    actionItems: Array.isArray(data.actionItems)
      ? data.actionItems.map((item: any) => ({
          action: String(item.action || ''),
          owner: String(item.owner || 'Circle Member'),
          timeframe: String(item.timeframe || 'Before next session'),
          category: (['dialogue', 'action', 'healing', 'creative', 'logistics'].includes(item.category)
            ? item.category
            : 'action') as AgendaCategory,
        }))
      : [],
    consensusThemes: Array.isArray(data.consensusThemes) ? data.consensusThemes : [],
  };
}
