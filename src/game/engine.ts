import { week1Events } from "../data/week1";
import type {
  Choice,
  ChoiceRecord,
  EffectTarget,
  GameState,
  NumericEffect,
  RouteTag,
  Settlement,
} from "./types";

const STORAGE_KEY = "hengyao-week1-save";

export const abilityLabels = {
  research: "研究",
  trading: "交易",
  riskControl: "风控",
  expression: "表达",
  collaboration: "协作",
  stressResistance: "抗压",
  workplaceJudgment: "职场",
  professionalEthics: "底线",
} as const;

export const meterLabels = {
  offerProgress: "Offer",
  riskAlert: "风险警戒",
  pressure: "压力",
  linCheTrust: "林澈",
  qinFangApproval: "秦放",
  jiangWanqingReview: "江晚晴",
  zhouYuanshanAttention: "周远山",
  teammateTrust: "队友信任",
} as const;

export const processLabels = {
  reportCompleteness: "报告完整",
  reportQuality: "报告质量",
  valuationConfidence: "估值可信",
  riskListQuality: "风险清单",
  presentationReadiness: "呈现准备",
  presence: "存在感",
  creditTheftRisk: "抢功风险",
  mistakeRate: "失误率",
} as const;

export const createInitialState = (): GameState => ({
  currentEventIndex: 0,
  weekComplete: false,
  abilities: {
    research: 45,
    trading: 40,
    riskControl: 40,
    expression: 42,
    collaboration: 42,
    stressResistance: 45,
    workplaceJudgment: 38,
    professionalEthics: 70,
  },
  meters: {
    offerProgress: 0,
    riskAlert: 0,
    pressure: 20,
    linCheTrust: 20,
    qinFangApproval: 10,
    jiangWanqingReview: 30,
    zhouYuanshanAttention: 0,
    teammateTrust: 20,
  },
  process: {
    reportCompleteness: 20,
    reportQuality: 20,
    valuationConfidence: 15,
    riskListQuality: 15,
    presentationReadiness: 20,
    presence: 20,
    creditTheftRisk: 0,
    mistakeRate: 0,
  },
  npcs: {
    shenZhiyi: {
      name: "沈知意",
      archetype: "名校精英型",
      affinity: 20,
      pressure: 22,
      stance: "观察你的结构能力",
    },
    guJingming: {
      name: "顾景明",
      archetype: "量化数据型",
      affinity: 20,
      pressure: 25,
      stance: "关注模型和证据",
    },
    xuJiaran: {
      name: "许嘉然",
      archetype: "展示表达型",
      affinity: 20,
      pressure: 28,
      stance: "寻找同类或竞争者",
    },
    chenMo: {
      name: "陈默",
      archetype: "扎实补位型",
      affinity: 20,
      pressure: 20,
      stance: "默默核对底稿",
    },
    liangRuoan: {
      name: "梁若安",
      archetype: "法商复合型",
      affinity: 20,
      pressure: 24,
      stance: "在意合规边界",
    },
  },
  flags: [],
  futureHooks: [],
  memories: [],
  routeTags: [],
  history: [],
});

export const getCurrentEvent = (state: GameState) =>
  week1Events[state.currentEventIndex];

export const saveState = (state: GameState) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const loadState = (): GameState | undefined => {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return undefined;
  }

  try {
    return JSON.parse(raw) as GameState;
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return undefined;
  }
};

export const clearSave = () => {
  window.localStorage.removeItem(STORAGE_KEY);
};

export const choose = (state: GameState, choice: Choice): GameState => {
  if (state.weekComplete) {
    return state;
  }

  const event = getCurrentEvent(state);
  const next = cloneState(state);
  const record: ChoiceRecord = {
    eventId: event.id,
    eventTitle: event.title,
    choiceId: choice.id,
    choiceLabel: choice.label,
    effects: choice.effects,
    immediateText: choice.immediateText,
    flags: choice.flags ?? [],
    memories: choice.memories ?? [],
    routeTags: choice.routeTags ?? [],
  };

  for (const effect of choice.effects) {
    applyEffect(next, effect);
  }

  next.flags = unique([...next.flags, ...(choice.flags ?? [])]);
  next.futureHooks = unique([...next.futureHooks, ...(choice.futureHooks ?? [])]);
  next.memories = [...next.memories, ...(choice.memories ?? [])];
  next.routeTags = [...next.routeTags, ...(choice.routeTags ?? [])];
  next.history = [...next.history, record];

  if (next.currentEventIndex >= week1Events.length - 1) {
    next.weekComplete = true;
    next.settlement = settleWeek1(next);
  } else {
    next.currentEventIndex += 1;
  }

  return next;
};

export const formatEffect = (effect: NumericEffect): string => {
  const [scope, key, field] = effect.target.split(".");
  const sign = effect.delta > 0 ? "+" : "";
  let label: string = effect.target;

  if (scope === "abilities") {
    label = abilityLabels[key as keyof typeof abilityLabels];
  }

  if (scope === "meters") {
    label = meterLabels[key as keyof typeof meterLabels];
  }

  if (scope === "process") {
    label = processLabels[key as keyof typeof processLabels];
  }

  if (scope === "npcs" && field === "affinity") {
    const npc = createInitialState().npcs[key as keyof GameState["npcs"]];
    label = `${npc.name}好感`;
  }

  return `${label} ${sign}${effect.delta}`;
};

export const getRouteName = (routeTags: RouteTag[]) => {
  const counts = routeTags.reduce<Record<RouteTag, number>>(
    (acc, tag) => ({ ...acc, [tag]: (acc[tag] ?? 0) + 1 }),
    {
      research: 0,
      trading: 0,
      risk: 0,
      team: 0,
      showcase: 0,
      grey: 0,
      steady: 0,
      pressure: 0,
    },
  );

  const ordered: Array<[RouteTag, string]> = [
    ["grey", "灰色竞争线"],
    ["risk", "逆风风控线"],
    ["team", "团队协调线"],
    ["trading", "进攻交易线"],
    ["showcase", "表达展示线"],
    ["research", "专业稳健线"],
    ["steady", "专业稳健线"],
    ["pressure", "压力修复线"],
  ];

  const [bestTag, label] = ordered.reduce(
    (best, current) => (counts[current[0]] > counts[best[0]] ? current : best),
    ordered[5],
  );

  if (counts[bestTag] === 0) {
    return "尚未成型";
  }

  return label;
};

const settleWeek1 = (state: GameState): Settlement => {
  const unlocked: string[] = [];
  const warnings: string[] = [];
  let offerText = "中游观察：下一周必须形成明确投资判断。";
  let rankLabel = "中游";

  if (state.meters.offerProgress >= 18) {
    rankLabel = "安全观察区";
    offerText = "导师组认为你具备继续观察价值，第一周站稳了桌边的位置。";
  }

  if (state.meters.offerProgress < 10) {
    rankLabel = "低排名观察";
    offerText = "江晚晴安排了一次短谈：你需要证明自己不是只会完成任务。";
  }

  if (state.meters.linCheTrust >= 30) {
    unlocked.push("林澈单独点评");
  }

  if (state.meters.qinFangApproval >= 22) {
    unlocked.push("交易部旁听机会");
  }

  if (state.meters.jiangWanqingReview >= 38) {
    unlocked.push("团队适配加成");
  }

  if (state.meters.riskAlert >= 25) {
    warnings.push("第 2 周答辩追问更严格");
  }

  if (state.process.creditTheftRisk >= 10) {
    warnings.push("许嘉然后续更可能借用你的材料或争夺曝光");
  }

  if (state.meters.pressure >= 45) {
    warnings.push("压力偏高，周末需要复盘或休息修复");
  }

  const routeName = getRouteName(state.routeTags);
  const mentorReview =
    state.meters.linCheTrust >= 34
      ? "林澈记住了你的判断路径。不是最漂亮的答案，但有承担观点的味道。"
      : state.meters.jiangWanqingReview >= 38
        ? "江晚晴认为你在团队场里还算稳，后续会继续观察你的边界感。"
        : "导师组暂时没有形成强记忆点。第二周需要拿出更清晰的判断。";

  return {
    title: "第 1 周结算",
    rankLabel,
    offerText,
    unlocked,
    warnings,
    routeName,
    mentorReview,
  };
};

const applyEffect = (state: GameState, effect: NumericEffect) => {
  const [scope, key, field] = effect.target.split(".");

  if (scope === "abilities") {
    const abilityKey = key as keyof GameState["abilities"];
    state.abilities[abilityKey] = clamp(state.abilities[abilityKey] + effect.delta);
    return;
  }

  if (scope === "meters") {
    const meterKey = key as keyof GameState["meters"];
    state.meters[meterKey] = clamp(state.meters[meterKey] + effect.delta);
    return;
  }

  if (scope === "process") {
    const processKey = key as keyof GameState["process"];
    state.process[processKey] = clamp(state.process[processKey] + effect.delta);
    return;
  }

  if (scope === "npcs" && field === "affinity") {
    const npcKey = key as keyof GameState["npcs"];
    state.npcs[npcKey].affinity = clamp(state.npcs[npcKey].affinity + effect.delta);
  }
};

const cloneState = (state: GameState): GameState =>
  JSON.parse(JSON.stringify(state)) as GameState;

const clamp = (value: number) => Math.max(0, Math.min(100, value));

const unique = (values: string[]) => Array.from(new Set(values));

export const eventsTotal = week1Events.length;
