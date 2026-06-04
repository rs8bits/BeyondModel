import { week1Events } from "../data/week1";
import { internProfiles } from "../data/interns";
import type {
  Choice,
  ChoiceRecord,
  EffectTarget,
  GameState,
  InternAction,
  InteractionType,
  NumericEffect,
  NpcInteraction,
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
      cooperationBias: 0,
      memories: [],
    },
    guJingming: {
      name: "顾景明",
      archetype: "量化数据型",
      affinity: 20,
      pressure: 25,
      stance: "关注模型和证据",
      cooperationBias: 0,
      memories: [],
    },
    xuJiaran: {
      name: "许嘉然",
      archetype: "展示表达型",
      affinity: 20,
      pressure: 28,
      stance: "寻找同类或竞争者",
      cooperationBias: 0,
      memories: [],
    },
    chenMo: {
      name: "陈默",
      archetype: "扎实补位型",
      affinity: 20,
      pressure: 20,
      stance: "默默核对底稿",
      cooperationBias: 0,
      memories: [],
    },
    liangRuoan: {
      name: "梁若安",
      archetype: "法商复合型",
      affinity: 20,
      pressure: 24,
      stance: "在意合规边界",
      cooperationBias: 0,
      memories: [],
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
    return normalizeState(JSON.parse(raw) as GameState);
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
    internActions: [],
  };

  for (const effect of choice.effects) {
    applyEffect(next, effect);
  }

  applyNpcInteractions(next, event.id, choice.npcInteractions ?? []);
  record.internActions = generateInternActions(next, event.id, choice);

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

  const closePartners = Object.values(state.npcs)
    .filter((npc) => npc.affinity >= 30 || npc.cooperationBias >= 18)
    .map((npc) => npc.name);

  if (closePartners.length > 0) {
    unlocked.push(`${closePartners.join("、")}后续更愿意合作`);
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

export const replaceLastInternActions = (
  state: GameState,
  actions: InternAction[],
): GameState => {
  if (!state.history.length || !actions.length) {
    return state;
  }

  const next = cloneState(state);
  const lastIndex = next.history.length - 1;
  next.history[lastIndex].internActions = actions.map((action) => ({
    ...action,
    source: "deepseek",
  }));
  return next;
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

const applyNpcInteractions = (
  state: GameState,
  eventId: string,
  interactions: NpcInteraction[],
) => {
  for (const interaction of interactions) {
    const npc = state.npcs[interaction.npc];
    const weight = getInteractionWeight(interaction.type);

    npc.cooperationBias = clamp(npc.cooperationBias + weight);
    npc.pressure = clamp(npc.pressure + getPressureDelta(interaction.type));
    npc.memories = [
      ...npc.memories,
      {
        id: `${eventId}_${interaction.npc}_${npc.memories.length + 1}`,
        eventId,
        summary: interaction.memory,
        tone: interaction.type,
        weight,
      },
    ].slice(-6);
  }
};

const generateInternActions = (
  state: GameState,
  eventId: string,
  choice: Choice,
): InternAction[] => {
  const directInteractions = new Map(
    (choice.npcInteractions ?? []).map((interaction) => [interaction.npc, interaction]),
  );

  return Object.entries(internProfiles).map(([npcKey, profile]) => {
    const key = npcKey as keyof GameState["npcs"];
    const npc = state.npcs[key];
    const direct = directInteractions.get(key);
    const defaultAction = profile.defaultActions[eventId];
    const chance = getCooperationChance(npc.affinity, npc.pressure, npc.cooperationBias, npc.memories.length);
    const latestPositiveMemory = [...npc.memories]
      .reverse()
      .find((memory) => memory.tone === "cooperate" || memory.tone === "support");

    if (direct && (direct.type === "cooperate" || direct.type === "support")) {
      return {
        npc: key,
        npcName: profile.name,
        eventId,
        actionKind: "cooperate",
        choiceLabel: "接受玩家合作信号",
        publicReason: `${profile.name}把这次互动记进了自己的判断：玩家不是只把同事当竞争对象。`,
        dialogue: getCooperationDialogue(profile.name),
        cooperationChance: chance,
        memoryUsed: direct.memory,
        source: "mock",
      };
    }

    if (direct && direct.type === "compete") {
      return {
        npc: key,
        npcName: profile.name,
        eventId,
        actionKind: "compete",
        choiceLabel: "把玩家视为直接竞争者",
        publicReason: `${profile.name}感到玩家正在争夺同一类曝光或资源，因此后续会更谨慎。`,
        dialogue: getCompetitionDialogue(profile.name),
        cooperationChance: chance,
        memoryUsed: direct.memory,
        source: "mock",
      };
    }

    if (latestPositiveMemory && chance >= 48) {
      return {
        npc: key,
        npcName: profile.name,
        eventId,
        actionKind: "support",
        choiceLabel: "主动延续上次合作",
        publicReason: `${profile.name}记得上一次被玩家尊重或合作，因此这次更愿意释放支援信号。`,
        dialogue: getFollowupDialogue(profile.name),
        cooperationChance: chance,
        memoryUsed: latestPositiveMemory.summary,
        source: "mock",
      };
    }

    return {
      npc: key,
      npcName: profile.name,
      eventId,
      actionKind: defaultAction.actionKind,
      choiceLabel: defaultAction.choiceLabel,
      publicReason: defaultAction.publicReason,
      dialogue: defaultAction.dialogue,
      cooperationChance: chance,
      memoryUsed: npc.memories[npc.memories.length - 1]?.summary,
      source: "mock",
    };
  });
};

const getCooperationChance = (
  affinity: number,
  pressure: number,
  cooperationBias: number,
  memoryCount: number,
) => clamp(Math.round(14 + affinity * 0.9 + cooperationBias + memoryCount * 4 - pressure * 0.22));

const getInteractionWeight = (type: InteractionType) => {
  if (type === "cooperate") return 16;
  if (type === "support") return 12;
  if (type === "boundary") return 5;
  if (type === "compete") return -10;
  return -4;
};

const getPressureDelta = (type: InteractionType) => {
  if (type === "cooperate" || type === "support") return -2;
  if (type === "compete") return 4;
  return 0;
};

const getCooperationDialogue = (name: string) => {
  const lines: Record<string, string> = {
    沈知意: "你的结构意识不错，后面可以一起校一下假设。",
    顾景明: "如果你愿意交换数据，我可以把模型区间给你看。",
    许嘉然: "这个方向能讲得更亮，我们可以一起打磨一下。",
    陈默: "我把资料口径再核一遍，有问题会提醒你。",
    梁若安: "你愿意把边界写清楚，这一点很重要。",
  };
  return lines[name] ?? "这次合作我记下了。";
};

const getCompetitionDialogue = (name: string) => {
  const lines: Record<string, string> = {
    沈知意: "你的结论还需要更强的假设支撑。",
    顾景明: "这个判断我会用数据再跑一遍。",
    许嘉然: "主讲机会就看谁更能撑住场了。",
    陈默: "我先自己核对吧。",
    梁若安: "这个边界我暂时保留意见。",
  };
  return lines[name] ?? "我会保持观察。";
};

const getFollowupDialogue = (name: string) => {
  const lines: Record<string, string> = {
    沈知意: "上次那个框架可以继续用，但结论要更前置。",
    顾景明: "我把新表跑出来了，你可以参考。",
    许嘉然: "我帮你把开场压到三十秒，效果会更好。",
    陈默: "我又查到一个口径差异，你可能会用得上。",
    梁若安: "这句话建议换个说法，风险边界会更稳。",
  };
  return lines[name] ?? "我可以继续帮一点。";
};

const cloneState = (state: GameState): GameState =>
  JSON.parse(JSON.stringify(state)) as GameState;

const clamp = (value: number) => Math.max(0, Math.min(100, value));

const unique = (values: string[]) => Array.from(new Set(values));

const normalizeState = (state: GameState): GameState => {
  const initial = createInitialState();
  const next = {
    ...initial,
    ...state,
    abilities: { ...initial.abilities, ...state.abilities },
    meters: { ...initial.meters, ...state.meters },
    process: { ...initial.process, ...state.process },
    npcs: initial.npcs,
    history: (state.history ?? []).map((record) => ({
      ...record,
      internActions: record.internActions ?? [],
    })),
  };

  for (const key of Object.keys(initial.npcs) as Array<keyof GameState["npcs"]>) {
    next.npcs[key] = {
      ...initial.npcs[key],
      ...(state.npcs?.[key] ?? {}),
      memories: state.npcs?.[key]?.memories ?? [],
      cooperationBias: state.npcs?.[key]?.cooperationBias ?? 0,
    };
  }

  return next;
};

export const eventsTotal = week1Events.length;
