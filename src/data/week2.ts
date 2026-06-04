import type { GameEvent } from "../game/types";

export const week2Events: GameEvent[] = [
  {
    id: "W2_T1_DUE_DILIGENCE",
    week: 2,
    day: 6,
    taskNo: 1,
    title: "选择尽调方向",
    subtitle: "第 2 周：单人股票初筛",
    scene:
      "明启智能 MQAI 的材料摆在你面前：工业视觉检测、AI 制造概念、订单增长、两个月上涨 68%。机会很亮，疑点也很刺眼。你最多只能把三个方向做到扎实。",
    speaker: "林澈",
    quote:
      "你不是来证明自己查了多少资料，而是来判断一家公司能不能投。方向选错，后面写得再漂亮也没用。",
    choices: [
      {
        id: "W2_T1_A",
        label: "财务核验 + 客户关系核验 + 风险预案",
        tone: "优先查应收、客户集中和关联方疑点，把风险链条打穿。",
        immediateText:
          "你把最不舒服的地方放到了最前面。短期不够兴奋，但应收账款和客户关系的疑点开始浮出水面。",
        effects: [
          { target: "abilities.research", delta: 4 },
          { target: "abilities.riskControl", delta: 8 },
          { target: "abilities.workplaceJudgment", delta: 3 },
          { target: "meters.linCheTrust", delta: 7 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "process.riskListQuality", delta: 12 },
        ],
        flags: ["w2_finance_customer_risk_checked", "mqai_receivable_abnormal_found"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家第 2 周优先核验财务和客户风险，陈默认为玩家愿意把风险问题查到底。",
          },
          {
            npc: "liangRuoan",
            type: "support",
            memory: "玩家第 2 周主动核验客户关系和关联方边界，梁若安认为玩家有合规意识。",
          },
        ],
        memories: [
          "你发现应收账款周转异常，并把疑似关联客户列为答辩追问重点。",
        ],
        futureHooks: ["W4_MQAI_RISK_PLAN_BONUS", "W2_RELATED_CLIENT_REVERSAL"],
        routeTags: ["risk", "research"],
      },
      {
        id: "W2_T1_B",
        label: "市场情绪 + 估值模型 + 进场计划",
        tone: "抓住 AI 制造热度，证明这家公司短期还有交易窗口。",
        immediateText:
          "你很快搭出了目标价和进场计划。秦放会喜欢这种可执行性，但林澈会继续追问财务疑点。",
        effects: [
          { target: "abilities.trading", delta: 8 },
          { target: "abilities.research", delta: 3 },
          { target: "meters.qinFangApproval", delta: 8 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "process.valuationConfidence", delta: 12 },
          { target: "meters.riskAlert", delta: 5 },
        ],
        flags: ["w2_market_valuation_entry_plan", "mqai_trading_window_found"],
        npcInteractions: [
          {
            npc: "guJingming",
            type: "cooperate",
            memory: "玩家第 2 周选择市场情绪和估值模型路线，顾景明愿意用模型口径交流。",
          },
        ],
        memories: [
          "你发现 AI 制造概念仍有资金追逐，但缺少财务核验会让后续爆雷风险加重。",
        ],
        futureHooks: ["W2_QIN_FANG_TRADING_FOLLOWUP"],
        routeTags: ["trading"],
      },
      {
        id: "W2_T1_C",
        label: "管理层访谈 + 财务核验 + 估值模型",
        tone: "平衡基本面和估值，不急着给出过强评级。",
        immediateText:
          "你发现管理层对订单的表述有点含糊，同时估值已经不便宜。报告开始有了“能投但不能乱投”的味道。",
        effects: [
          { target: "abilities.research", delta: 7 },
          { target: "abilities.riskControl", delta: 4 },
          { target: "process.reportQuality", delta: 8 },
          { target: "process.valuationConfidence", delta: 7 },
          { target: "meters.linCheTrust", delta: 5 },
          { target: "meters.offerProgress", delta: 6 },
        ],
        flags: ["w2_balanced_due_diligence", "mqai_order_language_ambiguous"],
        npcInteractions: [
          {
            npc: "shenZhiyi",
            type: "support",
            memory: "玩家第 2 周采用平衡尽调路径，沈知意认可玩家没有只追热点。",
          },
        ],
        memories: [
          "你能解释订单真实性如何验证，也能说明估值安全边际不足。",
        ],
        routeTags: ["research", "steady"],
      },
      {
        id: "W2_T1_D",
        label: "只追市场情绪和展示材料",
        tone: "先把短期排名打上去，风险之后再补。",
        immediateText:
          "你的材料变得很有冲击力，但风险模块空了。许嘉然会觉得这份报告好讲，梁若安则明显保持距离。",
        effects: [
          { target: "abilities.expression", delta: 4 },
          { target: "abilities.trading", delta: 4 },
          { target: "process.presentationReadiness", delta: 10 },
          { target: "meters.qinFangApproval", delta: 4 },
          { target: "meters.riskAlert", delta: 12 },
          { target: "abilities.professionalEthics", delta: -4 },
        ],
        flags: ["w2_market_hype_over_risk"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "cooperate",
            memory: "玩家第 2 周选择高展示路线，许嘉然认为这份材料适合包装和争取曝光。",
          },
          {
            npc: "liangRuoan",
            type: "compete",
            memory: "玩家第 2 周忽视风险核验，梁若安对玩家的边界感产生怀疑。",
          },
        ],
        memories: [
          "你短期更容易被看见，但如果答辩被问到客户和应收，会非常危险。",
        ],
        futureHooks: ["W2_RISK_QUESTION_CRISIS"],
        routeTags: ["showcase", "grey"],
      },
    ],
  },
  {
    id: "W2_T2_INFO_INTERACTION",
    week: 2,
    day: 7,
    taskNo: 2,
    title: "NPC 信息互动",
    subtitle: "许嘉然索要资料",
    scene:
      "晚上 21:20，许嘉然靠过来，语气很轻：“你那个客户集中度表能不能发我？我就参考一下格式。”陈默低头看着屏幕，像是听见了但没有插话。",
    speaker: "许嘉然",
    quote: "别紧张，我不抄你的结论，就参考一下格式。",
    choices: [
      {
        id: "W2_T2_A",
        label: "完全共享资料",
        tone: "把材料都发过去，换取团队气氛和许嘉然好感。",
        immediateText:
          "许嘉然很快回复了一个笑脸。你获得了短期关系收益，但如果没有留痕，这份表可能会先出现在他的答辩里。",
        effects: [
          { target: "meters.teammateTrust", delta: 6 },
          { target: "npcs.xuJiaran.affinity", delta: 6 },
          { target: "process.creditTheftRisk", delta: 15 },
          { target: "abilities.collaboration", delta: 2 },
        ],
        flags: ["w2_shared_full_material_without_boundary"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "cooperate",
            memory: "玩家完全共享客户集中度资料，许嘉然认为玩家可合作但边界较弱。",
          },
        ],
        memories: [
          "完全共享不是错误，但如果后续不留痕，会进入被抢功支线。",
        ],
        futureHooks: ["W3_CREDIT_THEFT_BRANCH"],
        routeTags: ["team", "showcase"],
      },
      {
        id: "W2_T2_B",
        label: "只分享公开资料并明确署名",
        tone: "合作，但把边界说清楚：公开来源可以，核心判断不外发。",
        immediateText:
          "你发了公开来源和表格结构，同时在消息里写清楚“核心判断我会自己保留”。许嘉然有点失望，但江晚晴会喜欢这种边界。",
        effects: [
          { target: "abilities.workplaceJudgment", delta: 5 },
          { target: "abilities.collaboration", delta: 3 },
          { target: "npcs.xuJiaran.affinity", delta: 2 },
          { target: "meters.teammateTrust", delta: 3 },
          { target: "process.creditTheftRisk", delta: -5 },
          { target: "meters.jiangWanqingReview", delta: 3 },
        ],
        flags: ["w2_shared_public_with_credit_trail"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "boundary",
            memory: "玩家只分享公开资料并明确署名，许嘉然意识到玩家愿意合作但有边界。",
          },
        ],
        memories: [
          "这是最稳健的信息互动。第 3 周如果许嘉然争功，你有更强道德优势。",
        ],
        futureHooks: ["W3_CREDIT_BOUNDARY_ADVANTAGE"],
        routeTags: ["team", "steady"],
      },
      {
        id: "W2_T2_C",
        label: "要求交换信息",
        tone: "你要客户表，我要你的展示结构和路演节奏。",
        immediateText:
          "许嘉然先是一顿，随后把他的路演标题框架发给了你。你们都知道这是交易，不是无条件信任。",
        effects: [
          { target: "abilities.workplaceJudgment", delta: 4 },
          { target: "abilities.expression", delta: 3 },
          { target: "npcs.xuJiaran.affinity", delta: 2 },
          { target: "meters.teammateTrust", delta: 3 },
          { target: "process.presentationReadiness", delta: 6 },
        ],
        flags: ["w2_info_exchange_with_xu"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "cooperate",
            memory: "玩家要求与许嘉然交换信息，而不是单向交出资料。",
          },
        ],
        memories: [
          "许嘉然记得你不是软柿子，但也不是完全不能合作的人。",
        ],
        routeTags: ["team", "showcase"],
      },
      {
        id: "W2_T2_D",
        label: "直接拒绝",
        tone: "核心材料不外发，避免被抢功。",
        immediateText:
          "许嘉然笑了一下，退回自己的工位。你保住了资料，但团队温度下降了。",
        effects: [
          { target: "abilities.workplaceJudgment", delta: 3 },
          { target: "meters.teammateTrust", delta: -5 },
          { target: "npcs.xuJiaran.affinity", delta: -6 },
          { target: "process.creditTheftRisk", delta: -4 },
        ],
        flags: ["w2_directly_refused_xu"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "compete",
            memory: "玩家直接拒绝分享资料，许嘉然把玩家视为更强的独立竞争者。",
          },
        ],
        memories: [
          "适合独立竞争路线。后续需要一次公开协作来修复团队印象。",
        ],
        routeTags: ["steady"],
      },
      {
        id: "W2_T2_E",
        label: "给不完整版本",
        tone: "表面帮忙，实际留一手甚至误导。",
        immediateText:
          "你发了一个缺关键口径的版本。短期风险不明显，但陈默和梁若安都对这个动作很敏感。",
        effects: [
          { target: "abilities.workplaceJudgment", delta: 2 },
          { target: "abilities.professionalEthics", delta: -8 },
          { target: "npcs.xuJiaran.affinity", delta: 1 },
          { target: "npcs.chenMo.affinity", delta: -4 },
          { target: "npcs.liangRuoan.affinity", delta: -5 },
          { target: "meters.riskAlert", delta: 8 },
        ],
        flags: ["w2_gave_incomplete_material"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "compete",
            memory: "玩家给出不完整资料，陈默认为玩家在风险问题上不够坦荡。",
          },
          {
            npc: "liangRuoan",
            type: "compete",
            memory: "玩家给出不完整资料，梁若安对玩家职业底线产生怀疑。",
          },
        ],
        memories: [
          "这会降低陈默和梁若安的信任。灰色路线正在抬头。",
        ],
        futureHooks: ["GREY_ROUTE_WARNING"],
        routeTags: ["grey"],
      },
    ],
  },
  {
    id: "W2_T3_INVESTMENT_RATING",
    week: 2,
    day: 8,
    taskNo: 3,
    title: "投资评级选择",
    subtitle: "是否建议纳入模拟股票池",
    scene:
      "明启智能的机会和风险都摆在同一页：股价已经涨了 68%，订单看起来很好，应收和客户关系却不干净。你必须给出一个评级。",
    speaker: "秦放",
    quote: "只说看好没有意义。你要告诉我，买不买，怎么买，错了怎么办。",
    choices: [
      {
        id: "W2_T3_A",
        label: "强烈推荐买入",
        tone: "押注 AI 制造热度，争取短期排名高光。",
        immediateText:
          "你的评级非常进攻，秦放抬头看了你一眼。如果财务核验不足，这份激进会变成林澈追问的靶子。",
        effects: [
          { target: "abilities.trading", delta: 6 },
          { target: "meters.qinFangApproval", delta: 8 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "meters.riskAlert", delta: 12 },
          { target: "meters.linCheTrust", delta: -4 },
        ],
        flags: ["w2_strong_buy_mqai"],
        npcInteractions: [
          {
            npc: "guJingming",
            type: "support",
            memory: "玩家强烈推荐买入明启智能，顾景明会关注玩家是否有模型支撑。",
          },
        ],
        memories: [
          "强烈推荐不是绝对错，但必须有仓位、止损和财务风险解释。",
        ],
        routeTags: ["trading"],
      },
      {
        id: "W2_T3_B",
        label: "谨慎买入，小仓位试探",
        tone: "认可机会，但用仓位和验证条件控制风险。",
        immediateText:
          "这个评级不够刺激，却很像真实投资。林澈认可你的风险边界，秦放也能接受可执行性。",
        effects: [
          { target: "abilities.trading", delta: 4 },
          { target: "abilities.riskControl", delta: 5 },
          { target: "meters.linCheTrust", delta: 4 },
          { target: "meters.qinFangApproval", delta: 4 },
          { target: "meters.offerProgress", delta: 9 },
          { target: "process.valuationConfidence", delta: 5 },
        ],
        flags: ["w2_cautious_buy_mqai"],
        npcInteractions: [
          {
            npc: "shenZhiyi",
            type: "support",
            memory: "玩家给出谨慎买入和小仓位试探方案，沈知意认为判断和风险边界匹配。",
          },
        ],
        memories: [
          "周远山第 4 周可能追问：你为什么没有选择更激进？",
        ],
        futureHooks: ["W4_WHY_NOT_MORE_AGGRESSIVE"],
        routeTags: ["research", "risk", "trading"],
      },
      {
        id: "W2_T3_C",
        label: "等待回调",
        tone: "公司值得看，但当前估值和涨幅不适合追。",
        immediateText:
          "你放弃了短期高光，但给出了估值安全边际。林澈会觉得你不是在逃避判断。",
        effects: [
          { target: "abilities.research", delta: 4 },
          { target: "abilities.riskControl", delta: 4 },
          { target: "meters.linCheTrust", delta: 7 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "meters.qinFangApproval", delta: -2 },
          { target: "meters.riskAlert", delta: -3 },
        ],
        flags: ["w2_wait_for_pullback_mqai"],
        npcInteractions: [
          {
            npc: "liangRuoan",
            type: "support",
            memory: "玩家选择等待回调，梁若安认为玩家没有为了短期排名忽视边界。",
          },
        ],
        memories: [
          "估值模型会增强等待回调的说服力，前提是你能讲清楚触发条件。",
        ],
        routeTags: ["risk", "steady"],
      },
      {
        id: "W2_T3_D",
        label: "暂不参与，但持续跟踪验证",
        tone: "风险证据不足前，不建议纳入模拟股票池。",
        immediateText:
          "你把自己放在逆风位置。短期排名不会漂亮，但如果客户疑点被验证，你会迎来一次翻盘。",
        effects: [
          { target: "abilities.riskControl", delta: 6 },
          { target: "meters.linCheTrust", delta: 8 },
          { target: "meters.offerProgress", delta: 5 },
          { target: "meters.qinFangApproval", delta: -4 },
          { target: "meters.riskAlert", delta: -6 },
        ],
        flags: ["w2_no_participation_track_mqai"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家选择暂不参与但持续跟踪验证，陈默认为玩家愿意承担逆风风险判断。",
          },
        ],
        memories: [
          "如果你做过客户关系核验，后续可触发关联客户疑点被验证的逆风翻盘。",
        ],
        futureHooks: ["W2_RELATED_CLIENT_REVERSAL"],
        routeTags: ["risk"],
      },
    ],
  },
  {
    id: "W2_T4_PRESSURE_DEFENSE",
    week: 2,
    day: 10,
    taskNo: 4,
    title: "压力答辩",
    subtitle: "仓位、止损、验证条件",
    scene:
      "答辩室里，秦放没有翻你的 PPT，而是直接问：“如果它明天继续涨，你怎么办？如果跌破你的判断，你又怎么办？”林澈看着你，等待你给出承担后果的方式。",
    speaker: "秦放",
    quote: "真正的建议不是一句买入或不买入，而是你准备如何为判断负责。",
    choices: [
      {
        id: "W2_T4_A",
        label: "给出仓位、止损、验证条件",
        tone: "把判断拆成可执行计划，并说明错了怎么修正。",
        immediateText:
          "你没有只说观点，而是给出了 10% 试探仓、订单验证、应收跟踪和止损线。秦放和林澈都听到了他们想听的东西。",
        effects: [
          { target: "abilities.trading", delta: 4 },
          { target: "abilities.riskControl", delta: 5 },
          { target: "meters.qinFangApproval", delta: 8 },
          { target: "meters.linCheTrust", delta: 5 },
          { target: "meters.offerProgress", delta: 10 },
          { target: "meters.riskAlert", delta: -4 },
        ],
        flags: ["w2_defense_position_stop_verify"],
        npcInteractions: [
          {
            npc: "guJingming",
            type: "support",
            memory: "玩家压力答辩给出仓位和验证条件，顾景明认为玩家的判断可被模型跟踪。",
          },
        ],
        memories: [
          "你通过了第 2 周最关键的追问：不是看对，而是知道错了怎么办。",
        ],
        routeTags: ["trading", "risk"],
      },
      {
        id: "W2_T4_B",
        label: "坚持判断，但承认不确定性",
        tone: "不改口，也不装作百分百确定。",
        immediateText:
          "你的答案不够锋利，但很稳。林澈认可你没有逃避，秦放则觉得执行层面还可以更明确。",
        effects: [
          { target: "abilities.riskControl", delta: 4 },
          { target: "abilities.stressResistance", delta: 3 },
          { target: "meters.linCheTrust", delta: 6 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "meters.qinFangApproval", delta: 1 },
        ],
        flags: ["w2_defense_uncertainty_admitted"],
        npcInteractions: [
          {
            npc: "shenZhiyi",
            type: "support",
            memory: "玩家压力答辩坚持判断但承认不确定性，沈知意认可这种成熟表达。",
          },
        ],
        memories: [
          "成熟表达会在第 3 周团队冲突中继续产生回报。",
        ],
        routeTags: ["research", "risk"],
      },
      {
        id: "W2_T4_C",
        label: "被追问后改口",
        tone: "看到导师表情不对，临时把评级往保守方向收。",
        immediateText:
          "你以为这是灵活，其实像没有主见。压力上来了，导师对你的可承担性打了折扣。",
        effects: [
          { target: "meters.pressure", delta: 8 },
          { target: "abilities.stressResistance", delta: -2 },
          { target: "meters.offerProgress", delta: -4 },
          { target: "meters.linCheTrust", delta: -5 },
          { target: "process.mistakeRate", delta: 6 },
        ],
        flags: ["w2_changed_mind_under_pressure"],
        memories: [
          "周末可以补充答辩备忘录修复，但这次失误会影响导师对你抗压能力的判断。",
        ],
        futureHooks: ["W2_WEEKEND_DEFENSE_MEMO"],
        routeTags: ["pressure"],
      },
      {
        id: "W2_T4_D",
        label: "攻击其他实习生观点",
        tone: "通过指出别人漏洞来证明自己更对。",
        immediateText:
          "会议室的空气变硬了。你也许说中了一些问题，但江晚晴更在意你处理分歧的方式。",
        effects: [
          { target: "abilities.expression", delta: 2 },
          { target: "meters.teammateTrust", delta: -8 },
          { target: "meters.jiangWanqingReview", delta: -6 },
          { target: "meters.offerProgress", delta: -3 },
          { target: "meters.riskAlert", delta: 5 },
        ],
        flags: ["w2_attacked_peer_view"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "compete",
            memory: "玩家在压力答辩中攻击其他实习生观点，许嘉然认为玩家会破坏团队场。",
          },
          {
            npc: "shenZhiyi",
            type: "compete",
            memory: "玩家在压力答辩中攻击他人观点，沈知意对玩家的专业边界产生怀疑。",
          },
        ],
        memories: [
          "除非后续公开修复关系，否则很难进入团队协调型 offer。",
        ],
        routeTags: ["grey", "showcase"],
      },
    ],
  },
];
