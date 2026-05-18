export type SportType =
  | 'Football'
  | 'Basketball'
  | 'Tennis'
  | 'Ice Hockey'
  | 'Baseball'
  | 'MMA';

export type EventPhase = 'Upcoming' | 'Live' | 'Completed';

export type MarketStatus = 'Active' | 'Suspended' | 'Monitoring' | 'Closed';

export type OddsStatus = 'Stable' | 'Updating' | 'Delayed' | 'Failed';

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type SyncStatus = 'Synced' | 'Delayed' | 'Failed';

export type IndicatorSeverity = 'low' | 'medium' | 'high';

export interface RiskIndicator {
  code: string;
  label: string;
  severity: IndicatorSeverity;
  description: string;
}

export interface OperatorNote {
  id: string;
  author: string;
  createdAt: string;
  text: string;
}

export interface OddsUpdateHistoryEntry {
  id: string;
  timestamp: string;
  status: OddsStatus;
  source: string;
  changedBy: string;
  note: string;
}

export interface SportsEvent {
  eventId: string;
  sportType: SportType;
  league: string;
  homeTeam: string;
  awayTeam: string;
  eventDate: string;
  eventPhase: EventPhase;
  marketStatus: MarketStatus;
  oddsStatus: OddsStatus;
  activeMarkets: number;
  riskLevel: RiskLevel;
  lastUpdated: string;
  assignedOperator: string;
  lastSyncStatus: SyncStatus;
  syncCheckedAt: string;
  currentScore: string | null;
  riskIndicators: RiskIndicator[];
  operatorNotes: OperatorNote[];
  oddsUpdateHistory: OddsUpdateHistoryEntry[];
}

export interface DashboardSummary {
  totalEvents: number;
  liveEvents: number;
  suspendedMarkets: number;
  highRiskEvents: number;
  failedUpdates: number;
}

export interface EventsDashboardResponse {
  items: SportsEvent[];
  total: number;
  summary: DashboardSummary;
}
