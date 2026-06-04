import type { GameEvent } from "../game/types";

export const week3Events: GameEvent[] = [
  {
    id: "W3_T1_TEAM_ROLE",
    week: 3,
    day: 11,
    taskNo: 1,
    title: "选择团队角色",
    subtitle: "第 3 周：小组组合竞赛",
    scene:
      "第三周的任务是《曜星成长组合方案》：三只股票、仓位、进场时机、止损线和 10 分钟小组路演。你被临时拉进一个强者小组，许嘉然想拿主讲，陈默在翻底稿，沈知意和顾景明已经开始争组合框架。",
    speaker: "江晚晴",
    quote:
      "这一周不只看你能不能赢，还看你能不能让一群想赢的人把事情做成。",
    choices: [
      {
        id: "W3_T1_A",
        label: "主导组合框架",
        tone: "把成长、防守、弹性三层逻辑先搭起来，自己承担方案主轴。",
        immediateText:
          "你拿起白板笔，把三只股票的角色拆成核心仓、观察仓和弹性仓。团队终于有了骨架，但所有人也默认你要承担更多责任。",
        effects: [
          { target: "abilities.research", delta: 4 },
          { target: "abilities.expression", delta: 4 },
          { target: "process.groupContribution", delta: 10 },
          { target: "process.reportQuality", delta: 6 },
          { target: "process.presence", delta: 6 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "meters.riskAlert", delta: 5 },
        ],
        flags: ["w3_led_portfolio_framework"],
        npcInteractions: [
          {
            npc: "shenZhiyi",
            type: "support",
            memory: "玩家第 3 周主动搭建组合框架，沈知意认可玩家愿意承担结构责任。",
          },
          {
            npc: "guJingming",
            type: "boundary",
            memory: "玩家第 3 周主导组合框架，顾景明会关注玩家是否尊重模型口径。",
          },
        ],
        memories: [
          "主导框架会提高组内贡献，但路演被问穿时责任也会优先落到你身上。",
        ],
        futureHooks: ["W4_PORTFOLIO_FRAMEWORK_REFERENCE"],
        routeTags: ["research", "showcase"],
      },
      {
        id: "W3_T1_B",
        label: "做风险控制负责人",
        tone: "不抢主讲，先把回撤、止损、黑天鹅和责任边界补齐。",
        immediateText:
          "你把最不讨喜的工作揽了下来。秦放没有立刻兴奋，但林澈注意到你开始替团队兜住下限。",
        effects: [
          { target: "abilities.riskControl", delta: 8 },
          { target: "abilities.collaboration", delta: 3 },
          { target: "process.groupContribution", delta: 8 },
          { target: "process.riskListQuality", delta: 8 },
          { target: "meters.linCheTrust", delta: 6 },
          { target: "meters.qinFangApproval", delta: -2 },
          { target: "meters.teammateTrust", delta: 4 },
          { target: "meters.offerProgress", delta: 6 },
        ],
        flags: ["w3_owned_risk_control"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家第 3 周主动承担风险控制，陈默认为玩家会把底稿风险放进主线。",
          },
          {
            npc: "liangRuoan",
            type: "support",
            memory: "玩家第 3 周主动承担风险控制，梁若安认为玩家重视责任边界。",
          },
        ],
        memories: [
          "风险控制负责人不一定最亮，但第 4 周如果被追问黑天鹅，这段经历会很有价值。",
        ],
        futureHooks: ["W4_BLACK_SWAN_RISK_PREP"],
        routeTags: ["risk", "team"],
      },
      {
        id: "W3_T1_C",
        label: "做数据模型负责人",
        tone: "用估值、动量和情景概率约束组合，不让讨论停在感觉上。",
        immediateText:
          "顾景明明显坐直了一点。你们很快把三种情景收益拆出来，但沈知意提醒你：模型不是结论本身。",
        effects: [
          { target: "abilities.research", delta: 5 },
          { target: "abilities.trading", delta: 5 },
          { target: "process.groupContribution", delta: 7 },
          { target: "process.valuationConfidence", delta: 9 },
          { target: "npcs.guJingming.affinity", delta: 6 },
          { target: "meters.qinFangApproval", delta: 3 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "meters.riskAlert", delta: 3 },
        ],
        flags: ["w3_owned_modeling"],
        npcInteractions: [
          {
            npc: "guJingming",
            type: "cooperate",
            memory: "玩家第 3 周选择数据模型负责人，顾景明愿意共享模型区间并一起校验。",
          },
        ],
        memories: [
          "模型负责人路线需要在答辩中主动说明局限，否则会被质疑把概率当确定。",
        ],
        futureHooks: ["W4_MODEL_LIMITATION_CHECK"],
        routeTags: ["research", "trading", "team"],
      },
      {
        id: "W3_T1_D",
        label: "争取主讲人",
        tone: "把曝光抓在自己手里，用表达能力换取导师记忆点。",
        immediateText:
          "你直接提出由自己主讲。许嘉然笑得很轻，会议桌的温度降了半格。机会变亮了，团队风险也变高了。",
        effects: [
          { target: "abilities.expression", delta: 8 },
          { target: "process.presence", delta: 10 },
          { target: "process.groupContribution", delta: 5 },
          { target: "meters.qinFangApproval", delta: 5 },
          { target: "meters.jiangWanqingReview", delta: -3 },
          { target: "meters.teammateTrust", delta: -6 },
          { target: "npcs.xuJiaran.affinity", delta: -4 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "meters.riskAlert", delta: 5 },
        ],
        flags: ["w3_claimed_main_speaker"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "compete",
            memory: "玩家第 3 周直接争取主讲人，许嘉然把玩家视为曝光位竞争者。",
          },
        ],
        memories: [
          "争主讲可以赢高光，但如果内容和团队关系撑不住，第三周结算会被江晚晴扣团队适配。",
        ],
        futureHooks: ["W3_MAIN_SPEAKER_PRESSURE"],
        routeTags: ["showcase", "pressure"],
      },
      {
        id: "W3_T1_E",
        label: "做协调者",
        tone: "不先抢角色，而是把框架、模型、风险和主讲拆成可协作分工。",
        immediateText:
          "你没有抢第一句话，而是把所有人的强项放进分工表。江晚晴路过时停了半秒，像是看见团队终于开始工作了。",
        effects: [
          { target: "abilities.collaboration", delta: 9 },
          { target: "abilities.workplaceJudgment", delta: 4 },
          { target: "process.groupContribution", delta: 9 },
          { target: "process.presence", delta: -2 },
          { target: "meters.jiangWanqingReview", delta: 8 },
          { target: "meters.teammateTrust", delta: 8 },
          { target: "meters.offerProgress", delta: 7 },
        ],
        flags: ["w3_team_coordinator"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家第 3 周做协调者并给陈默保留风险底稿位置，陈默更愿意补位。",
          },
          {
            npc: "xuJiaran",
            type: "boundary",
            memory: "玩家第 3 周做协调者并明确主讲与材料分工，许嘉然知道玩家会留边界。",
          },
        ],
        memories: [
          "协调者路线不会立刻最亮，但能显著降低小组赛互相拆台风险。",
        ],
        futureHooks: ["W4_TEAM_FIT_RECOMMENDATION"],
        routeTags: ["team", "steady"],
      },
    ],
  },
  {
    id: "W3_T2_PORTFOLIO_STYLE",
    week: 3,
    day: 12,
    taskNo: 2,
    title: "确定组合风格",
    subtitle: "三只股票、仓位和进场时机",
    scene:
      "八只候选股票被贴在会议室屏幕上。明启智能仍有热度，海铂储能波动很大，中澜电力稳得像一块石头，盛源地产则是危险但便宜的逆向标的。你必须推动团队定下组合风格。",
    speaker: "秦放",
    quote:
      "组合不是把三个喜欢的股票放一起。你们要告诉我：谁进攻，谁防守，谁负责错了以后让你们还能活着。",
    choices: [
      {
        id: "W3_T2_A",
        label: "进攻型组合",
        tone: "明启智能 + 海铂储能 + 星河传媒，用高弹性争短期排名。",
        immediateText:
          "组合很有冲击力。秦放喜欢这个进攻姿态，但林澈已经在纸上圈出了三个风险追问。",
        effects: [
          { target: "abilities.trading", delta: 7 },
          { target: "meters.qinFangApproval", delta: 9 },
          { target: "meters.linCheTrust", delta: -3 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "meters.riskAlert", delta: 13 },
          { target: "process.valuationConfidence", delta: 7 },
          { target: "process.groupContribution", delta: 4 },
        ],
        flags: ["w3_aggressive_portfolio"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "cooperate",
            memory: "玩家第 3 周推动进攻型组合，许嘉然认为这套方案适合做展示高光。",
          },
          {
            npc: "liangRuoan",
            type: "compete",
            memory: "玩家第 3 周推动进攻型组合，梁若安担心风险边界被压低。",
          },
        ],
        memories: [
          "进攻型组合能让秦放记住你，但第三周结算会检查风险警戒是否失控。",
        ],
        futureHooks: ["W4_AGGRESSIVE_PORTFOLIO_RISK_CHECK"],
        routeTags: ["trading", "showcase"],
      },
      {
        id: "W3_T2_B",
        label: "稳健型组合",
        tone: "云舟科技 + 中澜电力 + 东启材料，先控制回撤，再讲确定性。",
        immediateText:
          "方案很稳，甚至稳得有点没有火花。林澈点头，秦放则问你们是不是在做养老金组合。",
        effects: [
          { target: "abilities.riskControl", delta: 7 },
          { target: "meters.linCheTrust", delta: 8 },
          { target: "meters.qinFangApproval", delta: -3 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "meters.riskAlert", delta: -3 },
          { target: "process.riskListQuality", delta: 8 },
          { target: "process.presentationReadiness", delta: -2 },
          { target: "process.groupContribution", delta: 5 },
        ],
        flags: ["w3_defensive_portfolio"],
        npcInteractions: [
          {
            npc: "liangRuoan",
            type: "support",
            memory: "玩家第 3 周推动稳健型组合，梁若安认可玩家没有为了排名牺牲边界。",
          },
        ],
        memories: [
          "稳健路线需要解释为什么不是逃避收益，否则会被秦放压住。",
        ],
        routeTags: ["risk", "steady"],
      },
      {
        id: "W3_T2_C",
        label: "平衡型组合",
        tone: "东启材料 + 明启智能 + 中澜电力，成长、防守和弹性各有角色。",
        immediateText:
          "你把组合拆成核心仓、防守仓和弹性仓。它不是最刺激的方案，却最像一份可被投委会讨论的建议。",
        effects: [
          { target: "abilities.research", delta: 4 },
          { target: "abilities.trading", delta: 4 },
          { target: "abilities.riskControl", delta: 4 },
          { target: "meters.linCheTrust", delta: 4 },
          { target: "meters.qinFangApproval", delta: 4 },
          { target: "meters.offerProgress", delta: 10 },
          { target: "process.reportQuality", delta: 6 },
          { target: "process.groupContribution", delta: 6 },
        ],
        flags: ["w3_balanced_portfolio"],
        npcInteractions: [
          {
            npc: "shenZhiyi",
            type: "support",
            memory: "玩家第 3 周推动平衡型组合，沈知意认可玩家能把成长、防守和弹性放进同一框架。",
          },
          {
            npc: "guJingming",
            type: "support",
            memory: "玩家第 3 周推动平衡型组合，顾景明认为这套仓位能被模型解释。",
          },
        ],
        memories: [
          "平衡型组合最稳，但路演必须明确主线，否则会显得什么都想要。",
        ],
        futureHooks: ["W4_BALANCED_PORTFOLIO_REFERENCE"],
        routeTags: ["research", "risk", "trading"],
      },
      {
        id: "W3_T2_D",
        label: "事件驱动型组合",
        tone: "北辰药业 + 海铂储能 + 中澜电力，押注事件催化但保留防守仓。",
        immediateText:
          "方案有戏剧张力，也有失败路径。秦放认可你的机会意识，陈默却提醒北辰药业数据延期不是小事。",
        effects: [
          { target: "abilities.trading", delta: 8 },
          { target: "meters.qinFangApproval", delta: 6 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "meters.riskAlert", delta: 10 },
          { target: "process.presentationReadiness", delta: 6 },
          { target: "process.groupContribution", delta: 5 },
        ],
        flags: ["w3_event_driven_portfolio", "w3_beichen_risk_visible"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "boundary",
            memory: "玩家第 3 周推动事件驱动组合，陈默提醒北辰药业数据延期风险必须写清楚。",
          },
        ],
        memories: [
          "事件驱动路线需要风险预案配合，第三周冲突事件会检验你是否愿意写入北辰风险。",
        ],
        futureHooks: ["W4_EVENT_FAILURE_PLAN"],
        routeTags: ["trading", "pressure"],
      },
      {
        id: "W3_T2_E",
        label: "逆向型组合",
        tone: "盛源地产小仓位 + 中澜电力 + 东启材料，用纪律换逆向弹性。",
        immediateText:
          "周远山第一次主动问了一个问题：为什么敢碰盛源地产？你获得了注意，也把自己放进了更危险的审视里。",
        effects: [
          { target: "abilities.workplaceJudgment", delta: 5 },
          { target: "abilities.riskControl", delta: 3 },
          { target: "meters.zhouYuanshanAttention", delta: 8 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "meters.riskAlert", delta: 14 },
          { target: "meters.pressure", delta: 5 },
          { target: "process.groupContribution", delta: 5 },
        ],
        flags: ["w3_contrarian_portfolio"],
        npcInteractions: [
          {
            npc: "liangRuoan",
            type: "boundary",
            memory: "玩家第 3 周推动逆向型组合，梁若安要求写清仓位、退出纪律和责任边界。",
          },
        ],
        memories: [
          "逆向路线会吸引周远山注意，但如果没有仓位纪律，风险警戒会在结算时放大。",
        ],
        futureHooks: ["W4_CONTRARIAN_JUDGMENT_CHECK"],
        routeTags: ["risk", "grey"],
      },
    ],
  },
  {
    id: "W3_T3_TEAM_CONFLICT",
    week: 3,
    day: 13,
    taskNo: 3,
    title: "处理团队冲突",
    subtitle: "主讲、署名与北辰药业风险",
    scene:
      "路演前一晚，许嘉然把封面页改成了更像他风格的标题：“我来讲吧，你们负责材料，我表达比较稳。”几乎同一时间，陈默低声提醒你：北辰药业的关键数据延期，风险最好写进主线。",
    speaker: "陈默",
    quote:
      "我觉得要写进去，但他们好像不想影响方案亮点。你看怎么处理？",
    choices: [
      {
        id: "W3_T3_A",
        label: "明确分工署名，让许嘉然主讲，自己负责问答",
        tone: "给他曝光，但把材料贡献、风险问答和署名边界说清楚。",
        immediateText:
          "许嘉然拿到了开场，你保住了问答和署名。团队没有爆开，江晚晴也看见你不是靠告状保护贡献。",
        effects: [
          { target: "abilities.workplaceJudgment", delta: 7 },
          { target: "abilities.collaboration", delta: 5 },
          { target: "process.presentationReadiness", delta: 6 },
          { target: "process.creditTheftRisk", delta: -8 },
          { target: "meters.teammateTrust", delta: 6 },
          { target: "meters.jiangWanqingReview", delta: 5 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "npcs.xuJiaran.affinity", delta: 2 },
          { target: "npcs.chenMo.affinity", delta: 2 },
        ],
        flags: ["w3_credit_boundary_qna"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "boundary",
            memory: "玩家第 3 周允许许嘉然主讲但明确分工署名，许嘉然知道玩家会合作也会留边界。",
          },
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家第 3 周保留问答和风险位置，陈默认为自己的风险发现不会被吞掉。",
          },
        ],
        memories: [
          "这是成熟的署名边界路线。许嘉然仍能展示，但很难无痕拿走你的贡献。",
        ],
        futureHooks: ["W4_CREDIT_TRAIL_ADVANTAGE"],
        routeTags: ["team", "steady"],
      },
      {
        id: "W3_T3_B",
        label: "自己争主讲，压住分歧",
        tone: "把主讲权拿回来，不让许嘉然控制叙事节奏。",
        immediateText:
          "你赢下了主讲位，也输掉了一部分团队温度。陈默把风险页退回附录，许嘉然开始准备在问答里单独表现。",
        effects: [
          { target: "abilities.expression", delta: 8 },
          { target: "process.presence", delta: 10 },
          { target: "meters.qinFangApproval", delta: 4 },
          { target: "meters.teammateTrust", delta: -8 },
          { target: "meters.riskAlert", delta: 6 },
          { target: "meters.offerProgress", delta: 6 },
          { target: "npcs.xuJiaran.affinity", delta: -7 },
          { target: "npcs.chenMo.affinity", delta: -4 },
          { target: "process.creditTheftRisk", delta: 4 },
        ],
        flags: ["w3_fought_main_speaker"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "compete",
            memory: "玩家第 3 周在冲突中抢回主讲，许嘉然认为玩家不愿共享曝光。",
          },
          {
            npc: "chenMo",
            type: "ignore",
            memory: "玩家第 3 周压住团队分歧，陈默担心风险提醒不会被认真处理。",
          },
        ],
        memories: [
          "如果你表达和材料都强，这会成为高光；如果内容薄，第三周结算会触发抢位失败风险。",
        ],
        futureHooks: ["W3_MAIN_SPEAKER_PRESSURE"],
        routeTags: ["showcase", "grey"],
      },
      {
        id: "W3_T3_C",
        label: "支持陈默把风险写入主线",
        tone: "宁愿牺牲一点故事完整度，也把北辰药业风险放到台面上。",
        immediateText:
          "陈默第一次抬头看了你很久。方案变得不那么漂亮，但林澈会知道你们没有把问题藏起来。",
        effects: [
          { target: "abilities.riskControl", delta: 8 },
          { target: "process.riskListQuality", delta: 8 },
          { target: "process.groupContribution", delta: 6 },
          { target: "meters.linCheTrust", delta: 6 },
          { target: "meters.qinFangApproval", delta: -2 },
          { target: "meters.teammateTrust", delta: 5 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "npcs.chenMo.affinity", delta: 10 },
        ],
        flags: ["w3_risk_written_mainline"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家第 3 周支持陈默把北辰药业风险写入主线，陈默认为玩家尊重风险事实。",
          },
          {
            npc: "liangRuoan",
            type: "support",
            memory: "玩家第 3 周支持把北辰药业风险写入主线，梁若安认可玩家没有绕开责任边界。",
          },
        ],
        memories: [
          "高质量风险协作会在第 4 周黑天鹅追问里继续产生价值。",
        ],
        futureHooks: ["W4_CHEN_MO_RISK_ASSIST"],
        routeTags: ["risk", "team"],
      },
      {
        id: "W3_T3_D",
        label: "用温和措辞写入风险，并保留许嘉然高光",
        tone: "把风险改成关键观察项，同时让主讲页仍然有清晰投资故事。",
        immediateText:
          "你把“重大不确定”改成“关键观察项”，又在页脚保留了验证条件。许嘉然能讲，陈默也没有被迫沉默。",
        effects: [
          { target: "abilities.expression", delta: 5 },
          { target: "abilities.collaboration", delta: 8 },
          { target: "abilities.riskControl", delta: 5 },
          { target: "process.riskListQuality", delta: 5 },
          { target: "process.presentationReadiness", delta: 5 },
          { target: "process.groupContribution", delta: 8 },
          { target: "meters.jiangWanqingReview", delta: 7 },
          { target: "meters.teammateTrust", delta: 8 },
          { target: "meters.offerProgress", delta: 9 },
          { target: "meters.riskAlert", delta: -2 },
          { target: "npcs.chenMo.affinity", delta: 6 },
          { target: "npcs.xuJiaran.affinity", delta: 3 },
        ],
        flags: ["w3_balanced_conflict_mediation"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家第 3 周用温和措辞写入风险，陈默认为玩家能保护事实也保护团队表达。",
          },
          {
            npc: "xuJiaran",
            type: "cooperate",
            memory: "玩家第 3 周保留许嘉然展示空间，同时要求写清风险观察项。",
          },
        ],
        memories: [
          "这是第三周最稳的团队沟通路线：不牺牲事实，也不让团队叙事散掉。",
        ],
        futureHooks: ["W4_MATURE_DISAGREEMENT_REFERENCE"],
        routeTags: ["team", "risk", "showcase"],
      },
      {
        id: "W3_T3_E",
        label: "私下向导师说明自己贡献",
        tone: "不在组内正面冲突，但先向上同步自己的材料和分工。",
        immediateText:
          "你保住了一部分署名安全，却让团队感觉你绕开了他们。江晚晴不喜欢这种像告状又不像告状的方式。",
        effects: [
          { target: "abilities.workplaceJudgment", delta: 4 },
          { target: "process.presence", delta: 5 },
          { target: "process.creditTheftRisk", delta: -3 },
          { target: "meters.jiangWanqingReview", delta: -4 },
          { target: "meters.teammateTrust", delta: -6 },
          { target: "meters.riskAlert", delta: 4 },
          { target: "meters.offerProgress", delta: 2 },
        ],
        flags: ["w3_private_credit_sync"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "compete",
            memory: "玩家第 3 周私下向导师同步贡献，许嘉然认为玩家可能绕开团队争功。",
          },
          {
            npc: "shenZhiyi",
            type: "boundary",
            memory: "玩家第 3 周私下同步贡献，沈知意认为这能自保但不够团队化。",
          },
        ],
        memories: [
          "私下同步贡献能自保，但如果表达不够成熟，会损害团队适配评价。",
        ],
        routeTags: ["grey", "pressure"],
      },
    ],
  },
  {
    id: "W3_T4_GROUP_ROADSHOW",
    week: 3,
    day: 15,
    taskNo: 4,
    title: "小组路演",
    subtitle: "10 分钟组合方案答辩",
    scene:
      "周五 16:00，小组路演开始。屏幕上是你们的最终组合：成长、波动、回撤、止损和退出条件都被压进 10 分钟。周远山坐在最后一排，林澈和秦放一左一右，江晚晴只看团队如何接住彼此。",
    speaker: "林澈",
    quote:
      "我不关心这是不是最漂亮的组合。我关心你们是否知道自己在承担什么风险。",
    choices: [
      {
        id: "W3_T4_A",
        label: "自己主讲并承接追问",
        tone: "结论前置、仓位清楚、追问由你统一回答。",
        immediateText:
          "你的主讲很稳，追问也没有散。许嘉然不太甘心，但导师组承认你确实扛住了场。",
        effects: [
          { target: "abilities.expression", delta: 6 },
          { target: "abilities.stressResistance", delta: 5 },
          { target: "process.presentationReadiness", delta: 8 },
          { target: "process.groupContribution", delta: 10 },
          { target: "process.presence", delta: 8 },
          { target: "meters.qinFangApproval", delta: 5 },
          { target: "meters.linCheTrust", delta: 3 },
          { target: "meters.offerProgress", delta: 12 },
        ],
        flags: ["w3_player_led_roadshow"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "compete",
            memory: "玩家第 3 周路演自己主讲并承接追问，许嘉然承认玩家强但竞争心上升。",
          },
        ],
        memories: [
          "高光主讲成功会显著拉升 Offer 进度，但需要在结算中承受团队适配检验。",
        ],
        futureHooks: ["W4_MAIN_SPEAKER_HIGHLIGHT"],
        routeTags: ["showcase", "research"],
      },
      {
        id: "W3_T4_B",
        label: "许嘉然主讲，你在问答救场",
        tone: "把高光交给他，自己在导师追问时补证据、仓位和验证条件。",
        immediateText:
          "许嘉然开场漂亮，但第二个问题就卡在应收风险。你接过话，用仓位和验证条件把方案救回来。",
        effects: [
          { target: "abilities.collaboration", delta: 6 },
          { target: "abilities.stressResistance", delta: 5 },
          { target: "process.groupContribution", delta: 10 },
          { target: "process.presence", delta: 4 },
          { target: "meters.teammateTrust", delta: 9 },
          { target: "meters.jiangWanqingReview", delta: 6 },
          { target: "meters.linCheTrust", delta: 5 },
          { target: "meters.offerProgress", delta: 11 },
          { target: "npcs.xuJiaran.affinity", delta: 3 },
        ],
        flags: ["w3_qna_rescue"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "cooperate",
            memory: "玩家第 3 周让许嘉然主讲并在问答救场，许嘉然意识到玩家是可靠合作对象。",
          },
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家第 3 周问答救场时补充风险证据，陈默认为玩家没有让底稿白做。",
          },
        ],
        memories: [
          "低调救场路线会提高队友信任和江晚晴评价，第 4 周可能获得队友助攻。",
        ],
        futureHooks: ["W4_TEAMMATE_ASSIST"],
        routeTags: ["team", "steady"],
      },
      {
        id: "W3_T4_C",
        label: "让陈默或梁若安回答风险，你补组合框架",
        tone: "把专业问题交给最合适的人，自己负责把回答接回投资主线。",
        immediateText:
          "陈默的声音有点小，但证据扎实。你把他的风险回答接回组合仓位，团队第一次像一个整体。",
        effects: [
          { target: "abilities.riskControl", delta: 6 },
          { target: "abilities.collaboration", delta: 7 },
          { target: "process.groupContribution", delta: 10 },
          { target: "process.riskListQuality", delta: 6 },
          { target: "meters.teammateTrust", delta: 10 },
          { target: "meters.linCheTrust", delta: 6 },
          { target: "meters.jiangWanqingReview", delta: 4 },
          { target: "meters.offerProgress", delta: 10 },
          { target: "npcs.chenMo.affinity", delta: 4 },
          { target: "npcs.liangRuoan.affinity", delta: 4 },
        ],
        flags: ["w3_shared_risk_answer"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "support",
            memory: "玩家第 3 周让陈默回答风险并把回答接回主线，陈默感到自己的贡献被看见。",
          },
          {
            npc: "liangRuoan",
            type: "support",
            memory: "玩家第 3 周让风险负责人回答关键问题，梁若安认为玩家分工成熟。",
          },
        ],
        memories: [
          "共享风险问答会让团队适配评价变强，尤其适合研究线和风控线。",
        ],
        futureHooks: ["W4_SHARED_ANSWER_REFERENCE"],
        routeTags: ["risk", "team"],
      },
      {
        id: "W3_T4_D",
        label: "收益逻辑打满，风控轻描淡写",
        tone: "把时间留给上涨空间和催化，风险只说原则，不展开预案。",
        immediateText:
          "秦放听到了收益想象，林澈也听到了空白。方案很亮，但像一辆没有刹车测试记录的车。",
        effects: [
          { target: "abilities.trading", delta: 8 },
          { target: "meters.qinFangApproval", delta: 7 },
          { target: "meters.linCheTrust", delta: -5 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "meters.riskAlert", delta: 12 },
          { target: "process.riskListQuality", delta: -4 },
          { target: "process.groupContribution", delta: 5 },
        ],
        flags: ["w3_weak_risk_roadshow"],
        npcInteractions: [
          {
            npc: "liangRuoan",
            type: "compete",
            memory: "玩家第 3 周路演轻描淡写风险，梁若安认为玩家为了高光压低边界。",
          },
          {
            npc: "chenMo",
            type: "ignore",
            memory: "玩家第 3 周没有展开风险预案，陈默后续不确定是否还要主动补充底稿。",
          },
        ],
        memories: [
          "收益逻辑强但风控弱会让第 4 周最终答辩更容易被林澈压制。",
        ],
        futureHooks: ["W4_RISK_DEFENSE_REQUIRED"],
        routeTags: ["trading", "grey"],
      },
      {
        id: "W3_T4_E",
        label: "团队分歧当场暴露",
        tone: "每个人各自解释自己的部分，试图证明问题不在自己身上。",
        immediateText:
          "十分钟变成了五个人的自保。江晚晴合上了笔记本，导师组看到的不是观点分歧，而是团队失控。",
        effects: [
          { target: "meters.pressure", delta: 8 },
          { target: "meters.offerProgress", delta: -8 },
          { target: "meters.jiangWanqingReview", delta: -8 },
          { target: "meters.teammateTrust", delta: -12 },
          { target: "meters.riskAlert", delta: 10 },
          { target: "process.mistakeRate", delta: 8 },
          { target: "process.groupContribution", delta: -6 },
        ],
        flags: ["w3_team_breakdown"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "compete",
            memory: "玩家第 3 周路演时团队分歧暴露，许嘉然开始把责任往外切。",
          },
          {
            npc: "shenZhiyi",
            type: "compete",
            memory: "玩家第 3 周没有把团队分歧收束，沈知意认为玩家缺少项目承担力。",
          },
          {
            npc: "chenMo",
            type: "ignore",
            memory: "玩家第 3 周团队失控，陈默后续更倾向沉默自保。",
          },
        ],
        memories: [
          "团队拆台是第三周最危险的失败支线。第 4 周必须用公开复盘修复。",
        ],
        futureHooks: ["W4_TEAM_BREAKDOWN_REPAIR"],
        routeTags: ["pressure", "grey"],
      },
    ],
  },
];
