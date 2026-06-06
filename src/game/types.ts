export type AbilityKey =
  | "research"
  | "trading"
  | "riskControl"
  | "expression"
  | "collaboration"
  | "stressResistance"
  | "workplaceJudgment"
  | "professionalEthics";

export type MeterKey =
  | "offerProgress"
  | "riskAlert"
  | "pressure"
  | "linCheTrust"
  | "qinFangApproval"
  | "jiangWanqingReview"
  | "zhouYuanshanAttention"
  | "teammateTrust";

export type ProcessKey =
  | "reportCompleteness"
  | "reportQuality"
  | "valuationConfidence"
  | "riskListQuality"
  | "presentationReadiness"
  | "groupContribution"
  | "presence"
  | "creditTheftRisk"
  | "mistakeRate";

export type NpcKey =
  | "shenZhiyi"
  | "guJingming"
  | "xuJiaran"
  | "chenMo"
  | "liangRuoan";

export type RouteTag =
  | "research"
  | "trading"
  | "risk"
  | "team"
  | "showcase"
  | "grey"
  | "steady"
  | "pressure";

export type InteractionType =
  | "cooperate"
  | "support"
  | "compete"
  | "boundary"
  | "ignore";

export type InternActionKind =
  | "cooperate"
  | "support"
  | "compete"
  | "independent"
  | "risk_check"
  | "polish"
  | "observe";

export type EffectTarget =
  | `abilities.${AbilityKey}`
  | `meters.${MeterKey}`
  | `process.${ProcessKey}`
  | `npcs.${NpcKey}.affinity`;

export interface NumericEffect {
  target: EffectTarget;
  delta: number;
}

export interface Choice {
  id: string;
  label: string;
  tone: string;
  immediateText: string;
  effects: NumericEffect[];
  flags?: string[];
  memories?: string[];
  futureHooks?: string[];
  routeTags?: RouteTag[];
  npcInteractions?: NpcInteraction[];
}

export interface NpcInteraction {
  npc: NpcKey;
  type: InteractionType;
  memory: string;
}

export interface GameEvent {
  id: string;
  week: number;
  day: number;
  taskNo: number;
  title: string;
  subtitle: string;
  scene: string;
  speaker: string;
  quote: string;
  choices: Choice[];
}

export interface NpcState {
  name: string;
  archetype: string;
  affinity: number;
  pressure: number;
  stance: string;
  cooperationBias: number;
  memories: InternMemory[];
}

export interface InternMemory {
  id: string;
  eventId: string;
  summary: string;
  tone: InteractionType;
  weight: number;
}

export interface InternAction {
  npc: NpcKey;
  npcName: string;
  eventId: string;
  actionKind: InternActionKind;
  choiceLabel: string;
  publicReason: string;
  dialogue: string;
  cooperationChance: number;
  memoryUsed?: string;
  source: "mock" | "deepseek";
}

export interface ChoiceRecord {
  eventId: string;
  eventTitle: string;
  choiceId: string;
  choiceLabel: string;
  effects: NumericEffect[];
  immediateText: string;
  flags: string[];
  memories: string[];
  routeTags: RouteTag[];
  internActions: InternAction[];
}

export interface Settlement {
  week: number;
  title: string;
  rankLabel: string;
  offerText: string;
  unlocked: string[];
  warnings: string[];
  routeName: string;
  mentorReview: string;
  canContinue: boolean;
  finalScore?: number;
  destination?: string;
  endingCode?:
    | "formal"
    | "reserve"
    | "special"
    | "recommended"
    | "eliminated"
    | "grey";
}

export interface GameState {
  currentEventIndex: number;
  weekComplete: boolean;
  gameComplete: boolean;
  completedWeeks: number[];
  abilities: Record<AbilityKey, number>;
  meters: Record<MeterKey, number>;
  process: Record<ProcessKey, number>;
  npcs: Record<NpcKey, NpcState>;
  flags: string[];
  futureHooks: string[];
  memories: string[];
  routeTags: RouteTag[];
  history: ChoiceRecord[];
  settlement?: Settlement;
}
