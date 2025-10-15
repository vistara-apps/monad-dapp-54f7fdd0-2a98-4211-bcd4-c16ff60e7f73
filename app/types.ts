export type RitualStatus = 'scheduled' | 'completed_as_planned' | 'completed_with_grace' | 'missed' | 'renegotiated';

export type ProofLevel = 'simple_ack' | 'photo' | 'text_sum' | 'smart_contract';

export interface Ritual {
  id: string;
  name: string;
  intent: string;
  cadence: string;
  timeWindow: string;
  proofLevel: ProofLevel;
  importance: number;
  privacySetting: 'private' | 'shared';
  graceCount: number;
  createdAt: Date;
  nextScheduled: Date;
  status: RitualStatus;
  completionRate: number;
}

export interface RelationshipSpace {
  id: string;
  name: string;
  description: string;
  members: string[];
  trustIndex: number;
  ritualCount: number;
}

export interface TrustMetrics {
  adherenceScore: number;
  depthScore: number;
  reciprocityScore: number;
  overallScore: number;
}
