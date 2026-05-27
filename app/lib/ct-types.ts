export type HealthLevel = '正常' | '关注' | '预警' | '严重';

export type NavItem = {
  name: string;
  href: string;
  description: string;
};

export type OverviewMetric = {
  label: string;
  value: string;
  trend: string;
  status: HealthLevel | '稳定';
};

export type Station = {
  id: string;
  name: string;
  voltage: string;
  city: string;
  deviceCount: number;
  alertCount: number;
  riskCount: number;
};

export type Device = {
  id: string;
  name: string;
  station: string;
  voltage: string;
  model: string;
  manufacturer: string;
  commissionedAt: string;
  healthScore: number;
  level: HealthLevel;
  oilTemp: number;
  partialDischarge: number;
  dgaTotalHydrocarbon: number;
  loadCurrent: number;
  summary: string;
  strategy: string[];
  trend: number[];
  inferenceInsights?: InferenceInsight[];
  caseMatches?: CaseMatch[];
  decisionRecommendations?: DecisionRecommendation[];
};

export type SignalEvent = {
  id: string;
  deviceId: string;
  deviceName: string;
  faultType: string;
  triggeredAt: string;
  duration: string;
  severity: HealthLevel;
  waveform: number[];
  features: Array<{ label: string; value: string }>;
};

export type InferenceInsight = {
  title: string;
  value: string;
  detail: string;
};

export type CaseMatch = {
  id: string;
  faultType: string;
  similarity: number;
  action: string;
  result: string;
};

export type DecisionRecommendation = {
  level: string;
  title: string;
  description: string;
  window: string;
};

export type KnowledgeDoc = {
  id: string;
  category: string;
  title: string;
  tags: string[];
  abstract: string;
};

export type AiPreset = {
  question: string;
  answer: string;
};
