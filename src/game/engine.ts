import { gameEvents, weekMeta } from "../data/events";
import { internProfiles } from "../data/interns";
import type {
  Choice,
  ChoiceRecord,
  EffectTarget,
  GameState,
  InternAction,
  InternActionKind,
  InteractionType,
  NumericEffect,
  NpcInteraction,
  NpcKey,
  RouteTag,
  Settlement,
} from "./types";

const STORAGE_KEY = "hengyao-game-save";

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
  groupContribution: "组内贡献",
  presence: "存在感",
  creditTheftRisk: "抢功风险",
  mistakeRate: "失误率",
} as const;

export const createInitialState = (): GameState => ({
  currentEventIndex: 0,
  weekComplete: false,
  gameComplete: false,
  completedWeeks: [],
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
    groupContribution: 20,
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
  gameEvents[state.currentEventIndex];

export const getCurrentWeek = (state: GameState) => {
  if (state.settlement) {
    return state.settlement.week;
  }

  return (
    getCurrentEvent(state)?.week ??
    state.completedWeeks[state.completedWeeks.length - 1] ??
    1
  );
};

export const getWeekSubtitle = (week: number) => weekMeta[week]?.subtitle ?? "实习考察";

export const getWeekProgress = (state: GameState) => {
  const week = getCurrentWeek(state);
  const weekEvents = gameEvents.filter((event) => event.week === week);
  const firstIndex = gameEvents.findIndex((event) => event.week === week);
  const current = state.weekComplete
    ? weekEvents.length
    : Math.max(1, state.currentEventIndex - firstIndex + 1);

  return {
    current: Math.min(current, weekEvents.length),
    total: weekEvents.length,
  };
};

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
  if (state.weekComplete || state.gameComplete) {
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

  const isWeekEnd =
    next.currentEventIndex >= gameEvents.length - 1 ||
    gameEvents[next.currentEventIndex + 1].week !== event.week;

  if (isWeekEnd) {
    next.weekComplete = true;
    next.completedWeeks = uniqueNumbers([...next.completedWeeks, event.week]);
    next.settlement = settleWeek(next, event.week);
    next.gameComplete = next.currentEventIndex >= gameEvents.length - 1;
  } else {
    next.currentEventIndex += 1;
  }

  return next;
};

export const continueAfterSettlement = (state: GameState): GameState => {
  if (!state.weekComplete || state.gameComplete || !state.settlement?.canContinue) {
    return state;
  }

  const next = cloneState(state);
  next.currentEventIndex += 1;
  next.weekComplete = false;
  next.settlement = undefined;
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

const settleWeek = (state: GameState, week: number): Settlement => {
  if (week === 3) {
    return settleWeek3(state);
  }

  if (week === 2) {
    return settleWeek2(state);
  }

  return settleWeek1(state);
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
    week: 1,
    title: "第 1 周结算",
    rankLabel,
    offerText,
    unlocked,
    warnings,
    routeName,
    mentorReview,
    canContinue: true,
  };
};

const settleWeek2 = (state: GameState): Settlement => {
  const unlocked: string[] = [];
  const warnings: string[] = [];
  let rankLabel = "继续观察";
  let offerText = "你完成了明启智能初筛，但导师组仍在观察你是否能把判断稳定复用。";

  if (state.meters.offerProgress >= 45 && state.meters.riskAlert < 45) {
    rankLabel = "进入核心竞争圈";
    offerText = "你的第二周判断已经不只是作业，而像一份可以被讨论的投资建议。";
  } else if (state.meters.riskAlert >= 60) {
    rankLabel = "风险观察";
    offerText = "你的判断有冲击力，但风险警戒过高。第 3 周团队任务会更容易被追问边界。";
  } else if (state.meters.offerProgress < 22) {
    rankLabel = "边缘观察";
    offerText = "你没有明显失误，但缺少足够强的判断记忆点。第 3 周必须争取一次有效贡献。";
  }

  if (state.flags.includes("w2_finance_customer_risk_checked")) {
    unlocked.push("明启智能风险预案加成");
  }

  if (state.flags.includes("w2_cautious_buy_mqai")) {
    unlocked.push("谨慎买入路线：可在第 4 周延续 MQAI");
  }

  if (state.flags.includes("w2_no_participation_track_mqai")) {
    unlocked.push("逆风风控线：关联客户疑点翻盘伏笔");
  }

  if (state.flags.includes("w2_shared_public_with_credit_trail")) {
    unlocked.push("信息留痕优势：第 3 周可反制抢功");
  }

  const closePartners = Object.values(state.npcs)
    .filter((npc) => npc.affinity >= 32 || npc.cooperationBias >= 24)
    .map((npc) => npc.name);

  if (closePartners.length > 0) {
    unlocked.push(`${closePartners.join("、")}更可能在小组赛支援你`);
  }

  if (state.flags.includes("w2_gave_incomplete_material")) {
    warnings.push("灰色竞争预警：陈默和梁若安信任下降");
  }

  if (state.flags.includes("w2_attacked_peer_view")) {
    warnings.push("团队适配风险：第 3 周被孤立概率提高");
  }

  if (state.meters.riskAlert >= 50) {
    warnings.push("风险警戒偏高：导师追问会更尖锐");
  }

  if (state.process.creditTheftRisk >= 12) {
    warnings.push("被抢功概率偏高：需要留痕和署名边界");
  }

  const routeName = getRouteName(state.routeTags);
  const mentorReview =
    state.meters.qinFangApproval >= 24 && state.meters.linCheTrust >= 32
      ? "秦放认可你的执行计划，林澈也认为你的风险边界能被追问。"
      : state.meters.linCheTrust >= 36
        ? "林澈更信任你的研究判断，但秦放仍想看到更明确的交易执行。"
        : state.meters.qinFangApproval >= 24
          ? "秦放看到了你的进攻性，但导师组会继续检查你有没有低估风险。"
          : "导师组认为你完成了任务，但还没形成足够鲜明、可承担的职业定位。";

  return {
    week: 2,
    title: "第 2 周结算",
    rankLabel,
    offerText,
    unlocked,
    warnings,
    routeName,
    mentorReview,
    canContinue: true,
  };
};

const settleWeek3 = (state: GameState): Settlement => {
  const unlocked: string[] = [];
  const warnings: string[] = [];
  let rankLabel = "小组赛合格";
  let offerText = "你完成了小组组合竞赛，导师组认为你已经能在团队任务里承担一部分真实责任。";

  const teamScore =
    state.meters.offerProgress +
    Math.round(state.process.groupContribution * 0.28) +
    Math.round(state.meters.teammateTrust * 0.18) +
    Math.round(state.meters.jiangWanqingReview * 0.12) -
    Math.round(state.meters.riskAlert * 0.18) -
    Math.round(state.process.mistakeRate * 0.25);

  if (
    state.meters.offerProgress >= 72 &&
    state.process.groupContribution >= 50 &&
    state.meters.teammateTrust >= 45 &&
    state.meters.riskAlert < 68 &&
    !state.flags.includes("w3_team_breakdown")
  ) {
    rankLabel = "Offer 竞争圈";
    offerText = "你不只是把自己的部分做完了，还让小组方案在分歧里成立。导师组开始把你放进正式竞争名单。";
  } else if (
    teamScore >= 72 &&
    state.process.groupContribution >= 48 &&
    state.meters.riskAlert < 75 &&
    !state.flags.includes("w3_team_breakdown")
  ) {
    rankLabel = "强观察";
    offerText = "你的总分还没完全锁定 Offer 竞争圈，但第三周证明了你在团队场里有价值。第 4 周仍有上桌机会。";
  } else if (
    state.meters.riskAlert >= 75 ||
    state.flags.includes("w3_team_breakdown") ||
    state.abilities.professionalEthics <= 40
  ) {
    rankLabel = "危险观察";
    offerText = "小组赛暴露了风险、边界或团队适配问题。第 4 周开始前，导师组会重新评估你是否适合承担真实责任。";
  } else if (state.meters.offerProgress < 48 || state.meters.teammateTrust < 22) {
    rankLabel = "边缘观察";
    offerText = "你完成了任务，但小组贡献或团队信任不够有说服力。最后一周必须拿到一次明确高光或修复。";
  }

  if (state.process.groupContribution >= 50) {
    unlocked.push("项目承担力标签：导师认为你能承担小组任务核心部分");
  }

  if (state.meters.teammateTrust >= 55) {
    unlocked.push("队友助攻伏笔：第 4 周可触发实习生支援");
  }

  if (state.meters.jiangWanqingReview >= 55) {
    unlocked.push("团队适配加分：江晚晴会在最终评审中替你说一句话");
  }

  if (state.meters.zhouYuanshanAttention >= 10) {
    unlocked.push("周远山关注：逆向或产业视角进入导师组讨论");
  }

  if (state.flags.includes("w3_credit_boundary_qna")) {
    unlocked.push("署名边界成熟：许嘉然很难无痕借走你的贡献");
  }

  if (state.flags.includes("w3_balanced_conflict_mediation")) {
    unlocked.push("成熟分歧处理：第 4 周可引用团队冲突处理经历");
  }

  if (state.flags.includes("w3_qna_rescue") || state.flags.includes("w3_shared_risk_answer")) {
    unlocked.push("关键时刻靠谱：最后答辩可获得队友补位");
  }

  if (state.flags.includes("w3_aggressive_portfolio") && state.meters.riskAlert >= 60) {
    warnings.push("进攻组合风险偏高：最终答辩必须补仓位和止损纪律");
  }

  if (state.flags.includes("w3_fought_main_speaker") && state.meters.teammateTrust < 40) {
    warnings.push("主讲冲突未修复：团队适配评价会被压低");
  }

  if (state.flags.includes("w3_weak_risk_roadshow")) {
    warnings.push("路演风控薄弱：林澈第 4 周会重点追问风险预案");
  }

  if (state.flags.includes("w3_team_breakdown")) {
    warnings.push("团队拆台记录：第 4 周需要公开复盘修复");
  }

  if (state.abilities.professionalEthics <= 45) {
    warnings.push("职业底线偏低：灰色竞争路线预警");
  }

  if (state.process.creditTheftRisk >= 15) {
    warnings.push("抢功风险仍高：需要继续保留署名和贡献留痕");
  }

  if (state.meters.teammateTrust <= 22) {
    warnings.push("队友信任不足：最后一周被孤立概率提高");
  }

  const routeName = getRouteName(state.routeTags);
  const mentorReview =
    state.meters.jiangWanqingReview >= 58 && state.meters.teammateTrust >= 55
      ? "江晚晴认为你已经不是只会完成个人任务的人。你能处理分歧，也能让团队继续往前。"
      : state.meters.linCheTrust >= 50 && state.abilities.riskControl >= 58
        ? "林澈认可你的风险表达和证据链。第三周你没有为了路演好看牺牲判断边界。"
        : state.meters.qinFangApproval >= 45 && state.abilities.trading >= 58
          ? "秦放看到了你的进攻意识和组合执行力，但他也会看你最后一周能不能把风险补齐。"
          : state.meters.zhouYuanshanAttention >= 10
            ? "周远山注意到你的逆向或产业视角。这个方向有机会，但需要更强的责任纪律。"
            : "导师组认为你通过了小组赛，但还需要在最后一周证明自己能稳定承担更高压的判断。";

  return {
    week: 3,
    title: "第 3 周结算",
    rankLabel,
    offerText,
    unlocked,
    warnings,
    routeName,
    mentorReview,
    canContinue: false,
  };
};

export const replaceInternActionsForChoice = (
  state: GameState,
  eventId: string,
  choiceId: string,
  actions: InternAction[],
): GameState => {
  if (!state.history.length || !actions.length) {
    return state;
  }

  const next = cloneState(state);
  const recordIndex = next.history.findIndex(
    (record) => record.eventId === eventId && record.choiceId === choiceId,
  );

  if (recordIndex < 0) {
    return state;
  }

  next.history[recordIndex].internActions = actions.map((action) => ({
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
    const defaultAction = profile.defaultActions[eventId] ?? getFallbackInternAction(key, eventId);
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

const getFallbackInternAction = (
  npc: NpcKey,
  eventId: string,
): {
  actionKind: InternActionKind;
  choiceLabel: string;
  publicReason: string;
  dialogue: string;
} => {
  type FallbackAction = {
    actionKind: InternActionKind;
    choiceLabel: string;
    publicReason: string;
    dialogue: string;
  };
  type FallbackMap = Partial<Record<NpcKey, Record<string, FallbackAction>>>;

  const week2: FallbackMap = {
    shenZhiyi: {
      W2_T1_DUE_DILIGENCE: {
        actionKind: "independent",
        choiceLabel: "搭建明启智能基本面框架",
        publicReason: "她会先判断赛道、公司和风险证据是否能形成一致结论。",
        dialogue: "先别急着评级，我要看机会和风险是不是在同一个框架里。",
      },
      W2_T2_INFO_INTERACTION: {
        actionKind: "observe",
        choiceLabel: "观察玩家如何处理资料边界",
        publicReason: "她会通过信息共享方式判断玩家是否成熟。",
        dialogue: "共享可以，但边界最好说清楚。",
      },
      W2_T3_INVESTMENT_RATING: {
        actionKind: "risk_check",
        choiceLabel: "检查评级和证据是否匹配",
        publicReason: "她最在意结论强度是否超过证据强度。",
        dialogue: "评级可以保守，但理由不能模糊。",
      },
      W2_T4_PRESSURE_DEFENSE: {
        actionKind: "support",
        choiceLabel: "提醒答辩结论前置",
        publicReason: "如果玩家前面展现成熟判断，她会愿意帮忙校准表达顺序。",
        dialogue: "先说结论，再说错了怎么验证。",
      },
    },
    guJingming: {
      W2_T1_DUE_DILIGENCE: {
        actionKind: "independent",
        choiceLabel: "跑估值和趋势敏感性",
        publicReason: "他会用模型检查明启智能涨幅是否还能被基本面解释。",
        dialogue: "我先跑区间，涨了 68% 之后不能只看故事。",
      },
      W2_T2_INFO_INTERACTION: {
        actionKind: "observe",
        choiceLabel: "观察资料交换是否公平",
        publicReason: "他不喜欢单向索取，更愿意与有边界的人交换数据。",
        dialogue: "交换可以，单方面拿资料就没意思了。",
      },
      W2_T3_INVESTMENT_RATING: {
        actionKind: "compete",
        choiceLabel: "用模型挑战评级",
        publicReason: "如果玩家评级过强，他会用估值区间提出挑战。",
        dialogue: "这个评级需要更强的目标价假设。",
      },
      W2_T4_PRESSURE_DEFENSE: {
        actionKind: "support",
        choiceLabel: "补充模型跟踪指标",
        publicReason: "当玩家给出验证条件时，他更愿意共享可量化指标。",
        dialogue: "可以把订单增速和应收周转做成跟踪表。",
      },
    },
    xuJiaran: {
      W2_T1_DUE_DILIGENCE: {
        actionKind: "polish",
        choiceLabel: "寻找最容易讲亮的投资故事",
        publicReason: "他会优先抓 AI 制造、股价上涨和订单增长这些高光点。",
        dialogue: "这个题材很好讲，关键是第一页要有记忆点。",
      },
      W2_T2_INFO_INTERACTION: {
        actionKind: "cooperate",
        choiceLabel: "试探玩家资料边界",
        publicReason: "他会根据玩家是否留痕来判断后续能不能继续借力。",
        dialogue: "我就参考一下格式，不动你的结论。",
      },
      W2_T3_INVESTMENT_RATING: {
        actionKind: "polish",
        choiceLabel: "包装高评级叙事",
        publicReason: "如果玩家偏进攻，他会让故事更适合答辩曝光。",
        dialogue: "强推荐要讲得像机会，不要讲得像冲动。",
      },
      W2_T4_PRESSURE_DEFENSE: {
        actionKind: "observe",
        choiceLabel: "观察玩家能否扛住追问",
        publicReason: "他会据此判断第 3 周是否适合与玩家争主讲或合作。",
        dialogue: "答辩扛得住，主讲才有意义。",
      },
    },
    chenMo: {
      W2_T1_DUE_DILIGENCE: {
        actionKind: "risk_check",
        choiceLabel: "核回应收账款和客户口径",
        publicReason: "他最容易发现明启智能底稿里的风险细节。",
        dialogue: "我查一下客户和应收，可能有口径问题。",
      },
      W2_T2_INFO_INTERACTION: {
        actionKind: "support",
        choiceLabel: "提醒玩家留痕",
        publicReason: "如果他信任玩家，会提醒资料共享要保留署名和记录。",
        dialogue: "你发资料的话，最好把来源和整理人写上。",
      },
      W2_T3_INVESTMENT_RATING: {
        actionKind: "risk_check",
        choiceLabel: "补充客户疑点证据",
        publicReason: "当玩家重视风险时，他会更愿意把底稿细节交出来。",
        dialogue: "我这里有一个客户关系的疑点，你可能要写进去。",
      },
      W2_T4_PRESSURE_DEFENSE: {
        actionKind: "support",
        choiceLabel: "补充答辩备忘证据",
        publicReason: "如果玩家此前尊重他，他会继续在压力答辩中补位。",
        dialogue: "你说验证条件时，可以带上这个来源。",
      },
    },
    liangRuoan: {
      W2_T1_DUE_DILIGENCE: {
        actionKind: "risk_check",
        choiceLabel: "检查关联方和合规边界",
        publicReason: "她会优先看客户关系疑点是否会变成问责风险。",
        dialogue: "客户集中不是问题，问题是有没有关联方和披露边界。",
      },
      W2_T2_INFO_INTERACTION: {
        actionKind: "observe",
        choiceLabel: "观察资料共享是否留痕",
        publicReason: "她会通过这个场景判断玩家的职业边界。",
        dialogue: "共享资料最好留痕，不然后面很难说清贡献。",
      },
      W2_T3_INVESTMENT_RATING: {
        actionKind: "risk_check",
        choiceLabel: "提醒评级措辞不能越界",
        publicReason: "她不反对判断，但反对把不确定写成确定。",
        dialogue: "建议可以写，确定性不要写过头。",
      },
      W2_T4_PRESSURE_DEFENSE: {
        actionKind: "support",
        choiceLabel: "提醒风险预案措辞",
        publicReason: "当玩家愿意承认不确定性时，她会帮忙把边界说稳。",
        dialogue: "可以说试探仓，不要说无风险机会。",
      },
    },
  };

  const week3: FallbackMap = {
    shenZhiyi: {
      W3_T1_TEAM_ROLE: {
        actionKind: "independent",
        choiceLabel: "整理组合逻辑层级",
        publicReason: "她会先判断团队是否有清晰框架，再决定支持谁主导。",
        dialogue: "先定组合角色，再讨论哪只股票更亮。",
      },
      W3_T2_PORTFOLIO_STYLE: {
        actionKind: "risk_check",
        choiceLabel: "校准组合主线和假设",
        publicReason: "她会检查成长、防守和弹性是否各自承担明确功能。",
        dialogue: "平衡可以，但不能变成每个方向都沾一点。",
      },
      W3_T3_TEAM_CONFLICT: {
        actionKind: "observe",
        choiceLabel: "观察玩家如何处理分歧",
        publicReason: "她在意玩家是解决问题，还是把分歧变成个人曝光竞争。",
        dialogue: "冲突不是问题，问题是最后有没有形成方案。",
      },
      W3_T4_GROUP_ROADSHOW: {
        actionKind: "support",
        choiceLabel: "补充框架收束",
        publicReason: "如果团队没有失控，她会帮忙把回答接回核心假设。",
        dialogue: "可以回到核心仓、防守仓和弹性仓这条线。",
      },
    },
    guJingming: {
      W3_T1_TEAM_ROLE: {
        actionKind: "independent",
        choiceLabel: "快速跑组合情景表",
        publicReason: "他会用收益、波动和回撤区间判断团队方案是否可执行。",
        dialogue: "先把三种情景跑出来，别只凭叙事拍仓位。",
      },
      W3_T2_PORTFOLIO_STYLE: {
        actionKind: "compete",
        choiceLabel: "挑战仓位和模型假设",
        publicReason: "当组合风格过于主观时，他会用数据提出挑战。",
        dialogue: "这个权重可以，但要解释波动上限。",
      },
      W3_T3_TEAM_CONFLICT: {
        actionKind: "observe",
        choiceLabel: "等待分工稳定后补模型",
        publicReason: "他不想在主讲冲突里消耗时间，更关心模型口径能否保住。",
        dialogue: "你们先定谁讲，我这边模型口径不能乱改。",
      },
      W3_T4_GROUP_ROADSHOW: {
        actionKind: "support",
        choiceLabel: "补充量化跟踪指标",
        publicReason: "如果玩家尊重模型边界，他会在问答中给出可跟踪指标。",
        dialogue: "可以把止损线和波动区间一起说。",
      },
    },
    xuJiaran: {
      W3_T1_TEAM_ROLE: {
        actionKind: "polish",
        choiceLabel: "争取主讲和封面叙事",
        publicReason: "他会优先争取路演曝光，同时寻找能帮他补内容的人。",
        dialogue: "我来讲会顺一点，你们把材料逻辑给我就行。",
      },
      W3_T2_PORTFOLIO_STYLE: {
        actionKind: "polish",
        choiceLabel: "把组合包装成高记忆点故事",
        publicReason: "他会偏好进攻或平衡组合，因为更容易在 10 分钟里讲亮。",
        dialogue: "第一页必须让导师知道我们不是来凑股票的。",
      },
      W3_T3_TEAM_CONFLICT: {
        actionKind: "compete",
        choiceLabel: "试探主讲和署名边界",
        publicReason: "他会根据玩家是否留痕判断能不能进一步争曝光。",
        dialogue: "我讲可以，但这个开场得统一到我的节奏。",
      },
      W3_T4_GROUP_ROADSHOW: {
        actionKind: "polish",
        choiceLabel: "强化开场和转场",
        publicReason: "如果玩家保留他的展示空间，他会更愿意配合问答节奏。",
        dialogue: "开场我来压节奏，你把风险问答接住。",
      },
    },
    chenMo: {
      W3_T1_TEAM_ROLE: {
        actionKind: "risk_check",
        choiceLabel: "核对候选股票底稿风险",
        publicReason: "他会先找数据延期、口径不一致和披露不足的问题。",
        dialogue: "我先查底稿，有几个风险可能要提前写进去。",
      },
      W3_T2_PORTFOLIO_STYLE: {
        actionKind: "risk_check",
        choiceLabel: "提醒北辰药业数据延期",
        publicReason: "事件驱动或逆向组合会让他更担心风险没有写进主线。",
        dialogue: "北辰药业那个数据延期，最好别只放附录。",
      },
      W3_T3_TEAM_CONFLICT: {
        actionKind: "support",
        choiceLabel: "递交风险证据底稿",
        publicReason: "如果玩家之前尊重他，他会把关键证据交给玩家兜底。",
        dialogue: "这个来源你可以用，但我建议写得温和一点。",
      },
      W3_T4_GROUP_ROADSHOW: {
        actionKind: "support",
        choiceLabel: "补充风险问答证据",
        publicReason: "当玩家给他明确分工时，他会在关键追问里补证据。",
        dialogue: "这条风险我查过，可以回答。",
      },
    },
    liangRuoan: {
      W3_T1_TEAM_ROLE: {
        actionKind: "risk_check",
        choiceLabel: "检查责任边界和署名",
        publicReason: "她会优先确保材料贡献、风险措辞和问答责任不混乱。",
        dialogue: "分工和署名先写清楚，后面会少很多麻烦。",
      },
      W3_T2_PORTFOLIO_STYLE: {
        actionKind: "risk_check",
        choiceLabel: "审查仓位和退出纪律",
        publicReason: "高风险组合只有在仓位、止损和退出条件清楚时才可接受。",
        dialogue: "可以逆向，但不能没有退出纪律。",
      },
      W3_T3_TEAM_CONFLICT: {
        actionKind: "support",
        choiceLabel: "提醒风险措辞和贡献留痕",
        publicReason: "她会支持成熟边界，而不是支持任何一方抢功。",
        dialogue: "这句话可以写得不刺耳，但不能删掉。",
      },
      W3_T4_GROUP_ROADSHOW: {
        actionKind: "support",
        choiceLabel: "补充合规和责任边界",
        publicReason: "当玩家没有压低风险时，她会帮忙把问答措辞说稳。",
        dialogue: "我们建议的是纪律性仓位，不是无条件押注。",
      },
    },
  };

  return (
    week3[npc]?.[eventId] ??
    week2[npc]?.[eventId] ?? {
      actionKind: "observe",
      choiceLabel: "观察局势并调整自己的任务策略",
      publicReason: "该实习生会根据玩家刚才的选择，重新判断是合作、竞争还是保持距离。",
      dialogue: "我先看这一步会怎么影响后面的判断。",
    }
  );
};

const cloneState = (state: GameState): GameState =>
  JSON.parse(JSON.stringify(state)) as GameState;

const clamp = (value: number) => Math.max(0, Math.min(100, value));

const unique = (values: string[]) => Array.from(new Set(values));

const uniqueNumbers = (values: number[]) => Array.from(new Set(values));

const normalizeState = (state: GameState): GameState => {
  const initial = createInitialState();
  const next = {
    ...initial,
    ...state,
    abilities: { ...initial.abilities, ...state.abilities },
    meters: { ...initial.meters, ...state.meters },
    process: { ...initial.process, ...state.process },
    npcs: initial.npcs,
    completedWeeks: state.completedWeeks ?? [],
    gameComplete: state.gameComplete ?? false,
    history: (state.history ?? []).map((record) => ({
      ...record,
      internActions: record.internActions ?? [],
    })),
    settlement: state.settlement
      ? {
          ...state.settlement,
          week: state.settlement.week ?? 1,
          canContinue: state.settlement.canContinue ?? false,
        }
      : undefined,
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

export const eventsTotal = gameEvents.length;
