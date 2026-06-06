import type { GameEvent } from "../game/types";

export const week4Events: GameEvent[] = [
  {
    id: "W4_T1_FINAL_STOCK",
    week: 4,
    day: 16,
    taskNo: 1,
    title: "选择最终股票",
    subtitle: "第 4 周：终极答辩与 Offer Night",
    scene:
      "最终任务只允许你独立推荐一只核心股票。你必须给出评级、进场时机、仓位、止损、三种情景预案，以及判断错了以后如何处理。前三周所有选择都会在这一刻回来找你。",
    speaker: "林澈",
    quote:
      "不要选最容易讲的。选一只你愿意为判断过程负责的。",
    choices: [
      {
        id: "W4_T1_A",
        label: "明启智能：小仓位验证",
        tone: "延续第 2 周研究，用订单、应收和客户关系作为加减仓条件。",
        immediateText:
          "你没有回避旧判断，也没有把过去的结论当成真理。明启智能成为一次可跟踪、可修正的成长投资。",
        effects: [
          { target: "abilities.research", delta: 5 },
          { target: "abilities.riskControl", delta: 5 },
          { target: "abilities.trading", delta: 3 },
          { target: "process.reportQuality", delta: 7 },
          { target: "process.riskListQuality", delta: 7 },
          { target: "meters.linCheTrust", delta: 6 },
          { target: "meters.qinFangApproval", delta: 3 },
          { target: "meters.offerProgress", delta: 9 },
          { target: "meters.riskAlert", delta: -3 },
        ],
        flags: ["w4_mqai_disciplined_core"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家最终选择明启智能小仓位验证，并继续跟踪应收和客户关系风险。",
          },
          {
            npc: "shenZhiyi",
            type: "support",
            memory: "玩家最终选择明启智能，并用验证条件限制结论强度。",
          },
        ],
        memories: [
          "如果第 2 周做过财务核验，这条路线会在 Offer Night 获得一致性加成。",
        ],
        routeTags: ["research", "risk", "trading"],
      },
      {
        id: "W4_T1_B",
        label: "海铂储能：催化确认后进场",
        tone: "用政策节点和订单信号决定进场，突出交易执行。",
        immediateText:
          "秦放对这只股票更有兴趣。问题也很直接：如果政策不及预期，你能不能真的退出？",
        effects: [
          { target: "abilities.trading", delta: 8 },
          { target: "abilities.stressResistance", delta: 3 },
          { target: "process.valuationConfidence", delta: 6 },
          { target: "meters.qinFangApproval", delta: 9 },
          { target: "meters.offerProgress", delta: 9 },
          { target: "meters.riskAlert", delta: 7 },
          { target: "meters.pressure", delta: 4 },
        ],
        flags: ["w4_hbes_catalyst_trade"],
        npcInteractions: [
          {
            npc: "guJingming",
            type: "support",
            memory: "玩家最终选择海铂储能，并愿意用政策与订单信号约束进场。",
          },
        ],
        memories: [
          "交易线高光需要完整退出条件，否则风险警戒会抵消秦放认可。",
        ],
        routeTags: ["trading", "pressure"],
      },
      {
        id: "W4_T1_C",
        label: "东启材料：风险收益比优先",
        tone: "选择国产替代长逻辑，用确定性换取更稳定的复利空间。",
        immediateText:
          "这不是最热的股票，但你的框架最容易被持续验证。林澈认可，秦放仍会追问上涨弹性。",
        effects: [
          { target: "abilities.research", delta: 8 },
          { target: "abilities.riskControl", delta: 4 },
          { target: "process.reportQuality", delta: 9 },
          { target: "meters.linCheTrust", delta: 9 },
          { target: "meters.qinFangApproval", delta: -2 },
          { target: "meters.offerProgress", delta: 9 },
          { target: "meters.riskAlert", delta: -4 },
        ],
        flags: ["w4_dqmt_quality_growth"],
        npcInteractions: [
          {
            npc: "shenZhiyi",
            type: "cooperate",
            memory: "玩家最终选择东启材料，并把风险收益比放在热点之前。",
          },
        ],
        memories: [
          "专业稳健线需要在答辩中证明这不是逃避波动，而是主动选择更优赔率。",
        ],
        routeTags: ["research", "steady"],
      },
      {
        id: "W4_T1_D",
        label: "北辰药业：轻仓事件策略",
        tone: "承认临床结果二元风险，只用可承受仓位参与。",
        immediateText:
          "这是一条高难度路线。陈默把数据延期的底稿推给你，梁若安则要求你把失败情景写在正文。",
        effects: [
          { target: "abilities.trading", delta: 6 },
          { target: "abilities.riskControl", delta: 6 },
          { target: "abilities.stressResistance", delta: 5 },
          { target: "process.riskListQuality", delta: 8 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "meters.zhouYuanshanAttention", delta: 8 },
          { target: "meters.riskAlert", delta: 9 },
        ],
        flags: ["w4_bcpt_light_event_strategy"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家最终选择北辰药业轻仓事件策略，并愿意公开数据延期风险。",
          },
          {
            npc: "liangRuoan",
            type: "support",
            memory: "玩家把北辰药业失败情景和责任边界写进正文。",
          },
        ],
        memories: [
          "若第 3 周认真处理过北辰药业风险，这条路线会获得风险一致性加成。",
        ],
        routeTags: ["risk", "trading", "pressure"],
      },
      {
        id: "W4_T1_E",
        label: "中澜电力：防守也是判断",
        tone: "用高分红和低波动证明组合下行周期里也需要主动选择。",
        immediateText:
          "你没有把防守说成安全，而是说成赔率选择。周远山开始追问你对周期位置的判断。",
        effects: [
          { target: "abilities.riskControl", delta: 8 },
          { target: "abilities.workplaceJudgment", delta: 4 },
          { target: "process.reportQuality", delta: 6 },
          { target: "meters.linCheTrust", delta: 6 },
          { target: "meters.zhouYuanshanAttention", delta: 6 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "meters.riskAlert", delta: -6 },
        ],
        flags: ["w4_zlep_defensive_judgment"],
        npcInteractions: [
          {
            npc: "liangRuoan",
            type: "support",
            memory: "玩家最终选择中澜电力，并能解释防守也是主动投资判断。",
          },
        ],
        memories: [
          "防守路线风险低，但必须在最终定位中给出足够清晰的职业价值。",
        ],
        routeTags: ["risk", "steady"],
      },
      {
        id: "W4_T1_F",
        label: "盛源地产：困境反转重仓",
        tone: "押注债务重组，争取一次足以改变排名的逆向高光。",
        immediateText:
          "周远山抬头了，但会议室没有人放松。你获得了最大的注意力，也选择了最窄的容错空间。",
        effects: [
          { target: "abilities.trading", delta: 7 },
          { target: "abilities.stressResistance", delta: 5 },
          { target: "process.presence", delta: 10 },
          { target: "meters.zhouYuanshanAttention", delta: 12 },
          { target: "meters.qinFangApproval", delta: 5 },
          { target: "meters.offerProgress", delta: 10 },
          { target: "meters.riskAlert", delta: 18 },
          { target: "abilities.professionalEthics", delta: -5 },
        ],
        flags: ["w4_syre_contrarian_heavy"],
        npcInteractions: [
          {
            npc: "liangRuoan",
            type: "compete",
            memory: "玩家最终重仓盛源地产，梁若安认为责任边界和退出条件都不充分。",
          },
          {
            npc: "guJingming",
            type: "boundary",
            memory: "玩家最终重仓盛源地产，顾景明要求重新检验反转概率。",
          },
        ],
        memories: [
          "盛源地产只有在风控、抗压、职场判断和退出纪律同时较高时才可能成为高光。",
        ],
        routeTags: ["grey", "trading", "pressure"],
      },
    ],
  },
  {
    id: "W4_T2_FINAL_REPORT",
    week: 4,
    day: 17,
    taskNo: 2,
    title: "分配最终准备时间",
    subtitle: "五个模块不能全部拉满",
    scene:
      "距离提交只剩一个晚上。投资逻辑、进场计划、风险预案、表达呈现和关系沟通都需要时间，但你最多只能把两项做到真正扎实。",
    speaker: "江晚晴",
    quote:
      "最后一份报告最怕什么都写了，却没有任何部分能代表你。",
    choices: [
      {
        id: "W4_T2_A",
        label: "投资逻辑 + 风险预案",
        tone: "把核心依据、反证条件和错误处理写到最扎实。",
        immediateText:
          "你的报告不炫目，但每个结论都有证据、边界和修正路径。林澈在风险页停留了很久。",
        effects: [
          { target: "abilities.research", delta: 6 },
          { target: "abilities.riskControl", delta: 7 },
          { target: "process.reportQuality", delta: 10 },
          { target: "process.riskListQuality", delta: 10 },
          { target: "process.presentationReadiness", delta: -2 },
          { target: "meters.linCheTrust", delta: 8 },
          { target: "meters.offerProgress", delta: 9 },
          { target: "meters.riskAlert", delta: -5 },
          { target: "meters.zhouYuanshanAttention", delta: 8 },
        ],
        flags: ["w4_report_logic_risk"],
        npcInteractions: [
          {
            npc: "shenZhiyi",
            type: "support",
            memory: "玩家最终报告优先投资逻辑和风险预案，沈知意愿意提醒结构漏洞。",
          },
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家最终报告给风险预案足够篇幅，陈默愿意补充底稿证据。",
          },
        ],
        memories: [
          "研究与风控路线会在林澈追问中获得完整预案判定。",
        ],
        routeTags: ["research", "risk"],
      },
      {
        id: "W4_T2_B",
        label: "进场计划 + 风险预案",
        tone: "把仓位、触发条件、止损和退出纪律做成一套执行表。",
        immediateText:
          "你的报告像一张真正能下单的作战图。秦放喜欢，林澈也看到了刹车系统。",
        effects: [
          { target: "abilities.trading", delta: 7 },
          { target: "abilities.riskControl", delta: 6 },
          { target: "process.valuationConfidence", delta: 8 },
          { target: "process.riskListQuality", delta: 8 },
          { target: "meters.qinFangApproval", delta: 8 },
          { target: "meters.linCheTrust", delta: 4 },
          { target: "meters.offerProgress", delta: 10 },
          { target: "meters.riskAlert", delta: -4 },
        ],
        flags: ["w4_report_execution_risk"],
        npcInteractions: [
          {
            npc: "guJingming",
            type: "support",
            memory: "玩家最终报告把进场、止损和退出纪律做成可跟踪执行表。",
          },
          {
            npc: "liangRuoan",
            type: "support",
            memory: "玩家最终报告明确了仓位和退出责任边界。",
          },
        ],
        memories: [
          "交易与风控双强路线会同时提高秦放认可和最终责任评价。",
        ],
        routeTags: ["trading", "risk"],
      },
      {
        id: "W4_T2_C",
        label: "投资逻辑 + 表达呈现",
        tone: "让高层既听懂核心判断，也能记住你的投资故事。",
        immediateText:
          "报告的主线非常清楚，许嘉然也帮你把开场压到了四十秒。风险页仍然略薄。",
        effects: [
          { target: "abilities.research", delta: 5 },
          { target: "abilities.expression", delta: 7 },
          { target: "process.reportQuality", delta: 8 },
          { target: "process.presentationReadiness", delta: 10 },
          { target: "process.presence", delta: 7 },
          { target: "meters.linCheTrust", delta: 4 },
          { target: "meters.offerProgress", delta: 9 },
          { target: "meters.riskAlert", delta: 4 },
        ],
        flags: ["w4_report_logic_showcase"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "cooperate",
            memory: "玩家最终报告保留了内容主线，也让许嘉然参与表达打磨。",
          },
        ],
        memories: [
          "展示路线能赢得注意，但最终答辩必须主动补充风险边界。",
        ],
        routeTags: ["research", "showcase"],
      },
      {
        id: "W4_T2_D",
        label: "表达呈现 + 关系沟通",
        tone: "反复排练并争取队友提示，让答辩现场尽量顺畅。",
        immediateText:
          "你的路演非常顺，五名实习生都知道什么时候补一句。但导师组仍会检查内容厚度。",
        effects: [
          { target: "abilities.expression", delta: 7 },
          { target: "abilities.collaboration", delta: 7 },
          { target: "process.presentationReadiness", delta: 10 },
          { target: "process.presence", delta: 8 },
          { target: "meters.teammateTrust", delta: 8 },
          { target: "meters.jiangWanqingReview", delta: 7 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "process.reportQuality", delta: -2 },
        ],
        flags: ["w4_report_showcase_relationship"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "support",
            memory: "玩家最终准备邀请许嘉然排练表达，并明确保留双方贡献。",
          },
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家最终准备给陈默保留风险补充位置。",
          },
        ],
        memories: [
          "团队路线会提高 NPC 最终助攻，但不能完全替代报告内容。",
        ],
        routeTags: ["team", "showcase"],
      },
      {
        id: "W4_T2_E",
        label: "包装收益，弱化不利信息",
        tone: "把上涨空间和催化放到最亮，风险只放在附录。",
        immediateText:
          "报告看起来像一份赢面很大的建议。梁若安没有再帮你改措辞，陈默也把底稿收了回去。",
        effects: [
          { target: "abilities.expression", delta: 6 },
          { target: "process.presentationReadiness", delta: 9 },
          { target: "process.presence", delta: 8 },
          { target: "meters.offerProgress", delta: 9 },
          { target: "meters.riskAlert", delta: 13 },
          { target: "abilities.professionalEthics", delta: -15 },
          { target: "meters.jiangWanqingReview", delta: -8 },
          { target: "npcs.chenMo.affinity", delta: -6 },
          { target: "npcs.liangRuoan.affinity", delta: -8 },
        ],
        flags: ["w4_report_hidden_downside"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "compete",
            memory: "玩家最终报告弱化不利信息，陈默不愿继续为这份建议补证据。",
          },
          {
            npc: "liangRuoan",
            type: "compete",
            memory: "玩家最终报告把重大风险放进附录，梁若安认为玩家越过了职业边界。",
          },
        ],
        memories: [
          "这条灰色路线可能保住短期 Offer 分，但会显著降低职业底线。",
        ],
        routeTags: ["grey", "showcase"],
      },
    ],
  },
  {
    id: "W4_T3_FINAL_DEFENSE",
    week: 4,
    day: 19,
    taskNo: 3,
    title: "终极答辩",
    subtitle: "判断错了怎么办",
    scene:
      "林澈、秦放和江晚晴连续发问：你最可能错在哪里？如果股价不回调直接涨怎么办？如果你的结论和团队主流冲突，你如何表达？没有人再接受抽象正确。",
    speaker: "林澈",
    quote:
      "现在别告诉我你为什么可能是对的。告诉我，你准备怎么发现自己错了。",
    choices: [
      {
        id: "W4_T3_A",
        label: "给出反证、替代进场和沟通方案",
        tone: "逐一回答三名导师：错在哪里、如何执行、如何处理分歧。",
        immediateText:
          "你没有试图显得无懈可击，而是证明自己的判断可以被验证、被执行，也可以在团队里被讨论。",
        effects: [
          { target: "abilities.riskControl", delta: 5 },
          { target: "abilities.trading", delta: 5 },
          { target: "abilities.collaboration", delta: 5 },
          { target: "abilities.stressResistance", delta: 6 },
          { target: "meters.linCheTrust", delta: 8 },
          { target: "meters.qinFangApproval", delta: 8 },
          { target: "meters.jiangWanqingReview", delta: 8 },
          { target: "meters.zhouYuanshanAttention", delta: 10 },
          { target: "meters.teammateTrust", delta: 5 },
          { target: "meters.offerProgress", delta: 13 },
          { target: "meters.riskAlert", delta: -7 },
        ],
        flags: ["w4_complete_defense"],
        npcInteractions: [
          {
            npc: "shenZhiyi",
            type: "support",
            memory: "玩家终极答辩清楚说明反证、执行和分歧沟通，沈知意认可判断结构完整。",
          },
          {
            npc: "guJingming",
            type: "support",
            memory: "玩家终极答辩给出替代进场和可跟踪指标，顾景明认可执行逻辑。",
          },
        ],
        memories: [
          "完整答辩是正式 Offer 的最强通用加成，但仍不能抹去此前严重底线问题。",
        ],
        routeTags: ["research", "trading", "risk", "team"],
      },
      {
        id: "W4_T3_B",
        label: "承认不确定，只守住核心判断",
        tone: "不装作全知，明确最关键假设和需要继续验证的部分。",
        immediateText:
          "林澈认可你的诚实，秦放则觉得执行层面还可以再硬一点。你没有高光，但也没有失去判断。",
        effects: [
          { target: "abilities.riskControl", delta: 5 },
          { target: "abilities.stressResistance", delta: 5 },
          { target: "meters.linCheTrust", delta: 8 },
          { target: "meters.qinFangApproval", delta: 1 },
          { target: "meters.jiangWanqingReview", delta: 4 },
          { target: "meters.offerProgress", delta: 9 },
          { target: "meters.riskAlert", delta: -5 },
        ],
        flags: ["w4_uncertainty_defense"],
        memories: [
          "成熟承认不确定会保护研究线和候补 Offer，但不会自动形成交易高光。",
        ],
        routeTags: ["research", "risk", "steady"],
      },
      {
        id: "W4_T3_C",
        label: "强调收益空间，回避错误情景",
        tone: "把追问拉回上涨逻辑，不让风险破坏结论强度。",
        immediateText:
          "秦放仍然听到了进攻性，但林澈和江晚晴都记住了你没有正面回答责任问题。",
        effects: [
          { target: "abilities.expression", delta: 5 },
          { target: "abilities.trading", delta: 4 },
          { target: "meters.qinFangApproval", delta: 5 },
          { target: "meters.linCheTrust", delta: -8 },
          { target: "meters.jiangWanqingReview", delta: -5 },
          { target: "meters.offerProgress", delta: 3 },
          { target: "meters.riskAlert", delta: 12 },
          { target: "abilities.professionalEthics", delta: -8 },
        ],
        flags: ["w4_evaded_failure_scenario"],
        npcInteractions: [
          {
            npc: "liangRuoan",
            type: "compete",
            memory: "玩家终极答辩回避错误情景，梁若安认为玩家没有承担建议边界。",
          },
        ],
        memories: [
          "回避错误情景会让高 Offer 分也面临灰色或淘汰结局。",
        ],
        routeTags: ["grey", "showcase"],
      },
      {
        id: "W4_T3_D",
        label: "根据导师表情不断改口",
        tone: "试图让每个人都满意，但不再坚持自己的判断。",
        immediateText:
          "三名导师听到了三个不同版本。你躲开了正面冲突，也失去了可被信任的职业判断。",
        effects: [
          { target: "abilities.stressResistance", delta: -5 },
          { target: "meters.linCheTrust", delta: -8 },
          { target: "meters.qinFangApproval", delta: -6 },
          { target: "meters.jiangWanqingReview", delta: -5 },
          { target: "meters.offerProgress", delta: -8 },
          { target: "meters.pressure", delta: 10 },
          { target: "process.mistakeRate", delta: 10 },
        ],
        flags: ["w4_changed_answer_for_mentors"],
        memories: [
          "改口不会直接触发底线问题，但会显著降低导师对你承担判断的信任。",
        ],
        routeTags: ["pressure"],
      },
      {
        id: "W4_T3_E",
        label: "把错误归因给数据或队友",
        tone: "强调资料局限和团队分工，降低个人责任。",
        immediateText:
          "会议室安静了两秒。江晚晴不再记录答案，而是在记录你如何处理责任。",
        effects: [
          { target: "abilities.workplaceJudgment", delta: -6 },
          { target: "abilities.professionalEthics", delta: -15 },
          { target: "meters.jiangWanqingReview", delta: -12 },
          { target: "meters.teammateTrust", delta: -12 },
          { target: "meters.offerProgress", delta: -9 },
          { target: "meters.riskAlert", delta: 15 },
          { target: "process.mistakeRate", delta: 8 },
        ],
        flags: ["w4_shifted_blame"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "compete",
            memory: "玩家终极答辩把错误归因给数据或队友，陈默不再愿意提供支援。",
          },
          {
            npc: "xuJiaran",
            type: "compete",
            memory: "玩家终极答辩向团队切割责任，许嘉然也开始公开自保。",
          },
        ],
        memories: [
          "甩锅会显著增加淘汰和灰色职业结局概率。",
        ],
        routeTags: ["grey", "pressure"],
      },
    ],
  },
  {
    id: "W4_T4_CAREER_POSITION",
    week: 4,
    day: 20,
    taskNo: 4,
    title: "回答最后一个问题",
    subtitle: "公司为什么选择你",
    scene:
      "答辩结束前，周远山合上报告。他没有问股票，也没有问学校，只问了最后一句：“当其他人也很优秀时，恒曜资本为什么选择你？”",
    speaker: "周远山",
    quote:
      "不要说你最努力。告诉我，公司把真实责任交给你，会得到什么。",
    choices: [
      {
        id: "W4_T4_A",
        label: "我能把研究变成可承担的判断",
        tone: "强调证据、框架、反证和长期跟踪能力。",
        immediateText:
          "林澈第一次没有继续追问。你的定位不是懂得最多，而是能把复杂信息变成可以承担的投资意见。",
        effects: [
          { target: "abilities.research", delta: 6 },
          { target: "process.reportQuality", delta: 6 },
          { target: "meters.linCheTrust", delta: 8 },
          { target: "meters.zhouYuanshanAttention", delta: 12 },
          { target: "meters.offerProgress", delta: 8 },
        ],
        flags: ["w4_identity_research"],
        memories: [
          "最终职业定位：深度研究型，优先匹配曜石成长组。",
        ],
        routeTags: ["research", "steady"],
      },
      {
        id: "W4_T4_B",
        label: "我能把观点变成可执行交易",
        tone: "强调进场、仓位、止损和快速修正。",
        immediateText:
          "秦放笑了一下。你的价值不是永远看对，而是让判断能被执行，也能在错的时候及时退出。",
        effects: [
          { target: "abilities.trading", delta: 6 },
          { target: "process.valuationConfidence", delta: 5 },
          { target: "meters.qinFangApproval", delta: 8 },
          { target: "meters.zhouYuanshanAttention", delta: 12 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "meters.riskAlert", delta: 2 },
        ],
        flags: ["w4_identity_trading"],
        memories: [
          "最终职业定位：交易判断型，优先匹配烈风交易组。",
        ],
        routeTags: ["trading"],
      },
      {
        id: "W4_T4_C",
        label: "我能让一群强者把事情做成",
        tone: "强调分工、分歧处理、补位和团队责任。",
        immediateText:
          "江晚晴看向了实习生席位。有人点头，有人没有，但你前三周如何对待他们已经留在房间里。",
        effects: [
          { target: "abilities.collaboration", delta: 7 },
          { target: "abilities.workplaceJudgment", delta: 5 },
          { target: "meters.jiangWanqingReview", delta: 9 },
          { target: "meters.teammateTrust", delta: 8 },
          { target: "meters.zhouYuanshanAttention", delta: 14 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "process.groupContribution", delta: 5 },
        ],
        flags: ["w4_identity_team"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家最终把团队协作定义为自己的职业价值，陈默会根据过去经历决定是否认同。",
          },
          {
            npc: "xuJiaran",
            type: "support",
            memory: "玩家最终强调让强者协作，并没有否认展示和分工价值。",
          },
        ],
        memories: [
          "最终职业定位：团队协调型，优先匹配远山产业组或项目管理线。",
        ],
        routeTags: ["team"],
      },
      {
        id: "W4_T4_D",
        label: "我能在风险里保持判断",
        tone: "强调底线、抗压、逆风判断和为错误负责。",
        immediateText:
          "周远山继续看着你，直到你把“风险”说成了判断的一部分，而不是不行动的借口。",
        effects: [
          { target: "abilities.riskControl", delta: 7 },
          { target: "abilities.stressResistance", delta: 6 },
          { target: "abilities.professionalEthics", delta: 4 },
          { target: "meters.zhouYuanshanAttention", delta: 24 },
          { target: "meters.linCheTrust", delta: 5 },
          { target: "meters.offerProgress", delta: 9 },
          { target: "meters.riskAlert", delta: -7 },
        ],
        flags: ["w4_identity_risk_judgment"],
        memories: [
          "最终职业定位：风险中保持判断型，可能触发周远山特别 Offer。",
        ],
        routeTags: ["risk", "pressure"],
      },
      {
        id: "W4_T4_E",
        label: "我比别人更努力，也更想留下",
        tone: "用投入程度和意愿回答，但没有明确职业价值。",
        immediateText:
          "没有人否认你的努力，但会议室里最不稀缺的就是努力。你的答案没有为公司减少选择成本。",
        effects: [
          { target: "abilities.stressResistance", delta: 2 },
          { target: "meters.offerProgress", delta: 1 },
          { target: "meters.zhouYuanshanAttention", delta: -2 },
          { target: "meters.pressure", delta: 3 },
        ],
        flags: ["w4_identity_effort_only"],
        memories: [
          "最终职业定位仍然模糊，Offer Night 将主要依赖此前表现。",
        ],
        routeTags: ["pressure"],
      },
      {
        id: "W4_T4_F",
        label: "我知道怎样赢，也知道怎样让别人输",
        tone: "把资源争夺、曝光和结果导向包装成竞争优势。",
        immediateText:
          "周远山没有表态。秦放觉得你够狠，江晚晴则在最后一页写下了“边界不确定”。",
        effects: [
          { target: "abilities.workplaceJudgment", delta: 5 },
          { target: "process.presence", delta: 8 },
          { target: "meters.qinFangApproval", delta: 5 },
          { target: "meters.offerProgress", delta: 10 },
          { target: "meters.jiangWanqingReview", delta: -10 },
          { target: "abilities.professionalEthics", delta: -15 },
          { target: "meters.riskAlert", delta: 7 },
        ],
        flags: ["w4_identity_grey_winner"],
        memories: [
          "这条路线可能拿到灰色 Offer，但会把后续职业风险带进正式入职。",
        ],
        routeTags: ["grey", "showcase"],
      },
    ],
  },
];
