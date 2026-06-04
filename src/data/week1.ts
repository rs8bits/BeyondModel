import type { GameEvent } from "../game/types";

export const week1Events: GameEvent[] = [
  {
    id: "W1_T1_BREAK_ICE",
    week: 1,
    day: 1,
    taskNo: 1,
    title: "入职破冰",
    subtitle: "第一周：入场与光环褪色",
    scene:
      "恒曜资本 37 层会议室。八名实习生围坐在长桌两侧，窗外的城市像一张正在加载的行情图。江晚晴把工牌推到每个人面前。",
    speaker: "江晚晴",
    quote:
      "从今天开始，你们的学校、证书和实习经历都只算入场券。恒曜资本不会录用一张简历，只会录用一个能承担真实任务的人。",
    choices: [
      {
        id: "W1_T1_A",
        label: "强调名校、奖项和过往实习",
        tone: "把光环先打出去，争取第一眼被记住。",
        immediateText:
          "你的表达干净利落，会议桌另一端的许嘉然明显抬头看了你一眼。江晚晴则在平板上轻轻记了一笔。",
        effects: [
          { target: "abilities.expression", delta: 2 },
          { target: "npcs.xuJiaran.affinity", delta: 2 },
          { target: "meters.jiangWanqingReview", delta: -2 },
          { target: "process.presence", delta: 5 },
        ],
        flags: ["jiang_notes_player_showmanship", "xu_jiaran_sees_player_as_rival"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "compete",
            memory: "玩家第一天用履历和奖项建立存在感，许嘉然把玩家视为展示路线竞争者。",
          },
        ],
        memories: [
          "许嘉然把你视为同类竞争者，后续更可能靠近，也更可能正面争曝光。",
          "江晚晴认为你有展示欲，第三周如果继续抢主讲会额外扣团队适配。",
        ],
        futureHooks: ["W3_XU_JIARAN_MAIN_SPEAKER_CONFLICT"],
        routeTags: ["showcase"],
      },
      {
        id: "W1_T1_B",
        label: "强调研究兴趣和长期目标",
        tone: "把自己放进研究线，而不是只证明履历好看。",
        immediateText:
          "林澈没有说话，但视线停留得更久。江晚晴的表情也放松了一点，你没有抢镜，却留下了一个更稳的职业定位。",
        effects: [
          { target: "meters.linCheTrust", delta: 3 },
          { target: "meters.jiangWanqingReview", delta: 2 },
          { target: "abilities.expression", delta: 1 },
          { target: "process.reportQuality", delta: 2 },
        ],
        flags: ["lin_che_open_to_review_player"],
        memories: [
          "林澈愿意在第一周汇报后给你一次简短点评机会，前提是报告中有独立判断。",
        ],
        futureHooks: ["W1_LIN_CHE_PRIVATE_REVIEW"],
        routeTags: ["research", "steady"],
      },
      {
        id: "W1_T1_C",
        label: "低调介绍，先观察他人",
        tone: "把话说短，把注意力放到会议桌上的人。",
        immediateText:
          "你没有制造高光，但很快记住了每个人的表达方式。存在感略低，压力反而少了一截。",
        effects: [
          { target: "abilities.workplaceJudgment", delta: 4 },
          { target: "process.presence", delta: -2 },
          { target: "meters.pressure", delta: -2 },
        ],
        flags: ["player_observed_intern_styles"],
        memories: [
          "你观察到许嘉然喜欢抢节奏，陈默会记细节，梁若安对合规词非常敏感。",
        ],
        routeTags: ["team", "steady"],
      },
      {
        id: "W1_T1_D",
        label: "主动和陈默建立连接",
        tone: "不抢话，先找到一个可能长期互相补位的人。",
        immediateText:
          "陈默有点意外，但还是把自己整理的产业链资料目录发给了你。这个动作没有立刻出圈，却让你多了一条可靠的信息线。",
        effects: [
          { target: "abilities.collaboration", delta: 3 },
          { target: "npcs.chenMo.affinity", delta: 5 },
          { target: "meters.teammateTrust", delta: 4 },
          { target: "process.reportCompleteness", delta: 3 },
        ],
        flags: ["chen_mo_first_connection"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "cooperate",
            memory: "玩家第一天主动和陈默建立连接，并尊重他的资料整理能力。",
          },
        ],
        memories: [
          "陈默记得你第一天没有利用他的资料，而是先问他怎么看产业链风险。",
        ],
        futureHooks: ["W2_CHEN_MO_RISK_SUPPORT", "W4_TEAMMATE_ASSIST"],
        routeTags: ["team"],
      },
    ],
  },
  {
    id: "W1_T2_REPORT_ROUTE",
    week: 1,
    day: 1,
    taskNo: 2,
    title: "确定报告路线",
    subtitle: "国产算力芯片产业链投资机会初筛报告",
    scene:
      "任务邮件在 18:40 弹出：不超过 8 页，第二天 9 点前提交，每人 5 分钟汇报，导师 5 分钟追问。你只够把一个方向做到像样。",
    speaker: "林澈",
    quote: "第一份报告不看你堆了多少材料，先看你能不能形成可被追问的判断。",
    choices: [
      {
        id: "W1_T2_A",
        label: "做资料型报告",
        tone: "尽可能覆盖产业链、公司、政策和风险。",
        immediateText:
          "报告页数很满，资料完整度上去了，但结论像藏在表格夹缝里。林澈对这种学生式安全感不太买账。",
        effects: [
          { target: "process.reportCompleteness", delta: 12 },
          { target: "abilities.research", delta: 3 },
          { target: "meters.offerProgress", delta: 3 },
          { target: "meters.linCheTrust", delta: -2 },
          { target: "process.reportQuality", delta: 2 },
        ],
        flags: ["report_route_material_heavy"],
        memories: [
          "如果第二周仍然保守堆资料，会触发“学生思维”负面标签。",
        ],
        routeTags: ["steady"],
      },
      {
        id: "W1_T2_B",
        label: "做结论型报告",
        tone: "先给投资判断，再解释依据和验证路径。",
        immediateText:
          "你删掉了两页背景，把核心结论提前。林澈的关注明显上升，因为这份报告开始像一份投资意见。",
        effects: [
          { target: "process.reportQuality", delta: 12 },
          { target: "abilities.research", delta: 4 },
          { target: "meters.linCheTrust", delta: 10 },
          { target: "meters.offerProgress", delta: 8 },
          { target: "meters.pressure", delta: 4 },
        ],
        flags: ["report_route_conclusion_first"],
        memories: [
          "林澈记住你愿意承担判断，第 1 周汇报后更可能给你单独复盘。",
        ],
        futureHooks: ["W1_LIN_CHE_PRIVATE_REVIEW"],
        routeTags: ["research", "steady"],
      },
      {
        id: "W1_T2_C",
        label: "做交易型报告",
        tone: "强调景气度、催化、买点和仓位。",
        immediateText:
          "报告更像一份交易备忘录，秦放会喜欢这种可执行性。但如果风险模块不够，林澈会在追问里把你压住。",
        effects: [
          { target: "abilities.trading", delta: 5 },
          { target: "meters.qinFangApproval", delta: 8 },
          { target: "meters.offerProgress", delta: 6 },
          { target: "process.valuationConfidence", delta: 6 },
          { target: "meters.riskAlert", delta: 5 },
        ],
        flags: ["report_route_trade_oriented"],
        memories: [
          "秦放注意到你的交易意识；林澈会检查你有没有把风险讲清楚。",
        ],
        futureHooks: ["W2_TRADING_STYLE_FOLLOWUP"],
        routeTags: ["trading"],
      },
      {
        id: "W1_T2_D",
        label: "做展示包装型报告",
        tone: "PPT 先赢，故事线先抓人。",
        immediateText:
          "你的页面很漂亮，许嘉然甚至给了几个排版建议。但底层研究如果撑不住，漂亮会变成危险的外壳。",
        effects: [
          { target: "abilities.expression", delta: 5 },
          { target: "process.presentationReadiness", delta: 12 },
          { target: "npcs.xuJiaran.affinity", delta: 3 },
          { target: "meters.linCheTrust", delta: -6 },
          { target: "meters.riskAlert", delta: 8 },
        ],
        flags: ["report_route_showcase_packaging"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "cooperate",
            memory: "玩家采用展示包装路线，并接受许嘉然的排版和叙事建议。",
          },
        ],
        memories: [
          "许嘉然更愿意靠近你，但林澈对你的内容厚度产生怀疑。",
        ],
        futureHooks: ["W3_SHOWCASE_ROUTE_DOUBLE_PENALTY"],
        routeTags: ["showcase"],
      },
      {
        id: "W1_T2_G",
        label: "邀请沈知意一起校准报告结构",
        tone: "把框架拿给最稳的人看，换取结构上的合作。",
        immediateText:
          "沈知意没有替你写结论，但帮你指出了两个层级混在一起的问题。她记住了你愿意接受专业建议，而不是只想自己出风头。",
        effects: [
          { target: "npcs.shenZhiyi.affinity", delta: 6 },
          { target: "abilities.research", delta: 3 },
          { target: "process.reportQuality", delta: 6 },
          { target: "meters.linCheTrust", delta: 3 },
          { target: "meters.pressure", delta: 3 },
        ],
        flags: ["shen_zhiyi_structure_collab"],
        npcInteractions: [
          {
            npc: "shenZhiyi",
            type: "cooperate",
            memory: "玩家邀请沈知意校准报告结构，并采纳了她对假设层级的提醒。",
          },
        ],
        memories: [
          "沈知意记得你尊重结构建议。后续如果你报告路线清楚，她更可能主动提醒漏洞。",
        ],
        futureHooks: ["W2_SHEN_ZHIYI_STRUCTURE_SUPPORT"],
        routeTags: ["research", "team"],
      },
      {
        id: "W1_T2_H",
        label: "和顾景明交换公开数据口径",
        tone: "不交底私有判断，只交换公开数据和估值口径。",
        immediateText:
          "顾景明接受了这个边界。他给你看了一个粗略敏感性表，你也把公开产业链口径发给了他。合作没有失控，反而让你更稳。",
        effects: [
          { target: "npcs.guJingming.affinity", delta: 5 },
          { target: "abilities.trading", delta: 3 },
          { target: "process.valuationConfidence", delta: 7 },
          { target: "abilities.workplaceJudgment", delta: 3 },
          { target: "meters.teammateTrust", delta: 2 },
        ],
        flags: ["gu_jingming_public_data_exchange"],
        npcInteractions: [
          {
            npc: "guJingming",
            type: "cooperate",
            memory: "玩家和顾景明只交换公开数据口径，既合作又保留边界。",
          },
        ],
        memories: [
          "顾景明记得你尊重数据交换边界。后续他更可能主动共享模型区间。",
        ],
        futureHooks: ["W2_GU_JINGMING_MODEL_SHARE"],
        routeTags: ["trading", "team"],
      },
      {
        id: "W1_T2_E",
        label: "带着高级问题请教导师",
        tone: "先准备，再把问题问到判断边界上。",
        immediateText:
          "你没有问“该怎么写”，而是问“估值和国产替代逻辑冲突时如何排序”。林澈的回答很短，但给了你一个真正的切入点。",
        effects: [
          { target: "meters.linCheTrust", delta: 6 },
          { target: "process.reportQuality", delta: 7 },
          { target: "abilities.research", delta: 2 },
          { target: "meters.offerProgress", delta: 5 },
          { target: "meters.pressure", delta: 3 },
        ],
        flags: ["asked_advanced_mentor_question"],
        memories: [
          "林澈认为你的问题已经接近真实投研工作，而不是作业求助。",
        ],
        routeTags: ["research"],
      },
      {
        id: "W1_T2_F",
        label: "带着基础问题请教导师",
        tone: "先求稳，避免方向完全做错。",
        immediateText:
          "你得到了明确答案，也少走了弯路。但林澈发现你还没进入投资判断的状态。",
        effects: [
          { target: "process.reportCompleteness", delta: 5 },
          { target: "meters.linCheTrust", delta: -3 },
          { target: "meters.pressure", delta: -2 },
        ],
        flags: ["asked_basic_mentor_question"],
        memories: [
          "导师没有否定你，但会在汇报中更关注你是否只是照着答案完成任务。",
        ],
        routeTags: ["steady"],
      },
    ],
  },
  {
    id: "W1_T3_DATA_CONFLICT",
    week: 1,
    day: 2,
    taskNo: 3,
    title: "资料冲突事件",
    subtitle: "两组市场规模数据互相打架",
    scene:
      "凌晨 00:35，你发现两份报告对国产算力芯片市场空间的预测相差接近一倍。一个数字能让报告更好看，另一个数字会让结论显得保守。",
    speaker: "陈默",
    quote: "这个口径不一样。你要直接用乐观的，还是把差异写出来？",
    choices: [
      {
        id: "W1_T3_A",
        label: "采用乐观数据",
        tone: "让报告更有想象空间，汇报更有冲击力。",
        immediateText:
          "你的投资机会看起来更亮了，但风险警戒也在上升。如果明天答不上口径差异，这个数字会反咬你。",
        effects: [
          { target: "process.presentationReadiness", delta: 5 },
          { target: "abilities.expression", delta: 2 },
          { target: "meters.offerProgress", delta: 3 },
          { target: "meters.riskAlert", delta: 8 },
          { target: "process.mistakeRate", delta: 5 },
        ],
        flags: ["used_optimistic_data"],
        memories: [
          "林澈可能追问乐观数据口径；如果答不上来，信任会继续下滑。",
        ],
        futureHooks: ["W1_LIN_CHE_DATA_CHALLENGE"],
        routeTags: ["showcase", "trading"],
      },
      {
        id: "W1_T3_B",
        label: "采用保守数据",
        tone: "宁可少一点弹性，也不把口径风险藏起来。",
        immediateText:
          "报告变得不那么兴奋，但风险更可控。林澈会更相信你，秦放则可能觉得交易弹性不足。",
        effects: [
          { target: "abilities.riskControl", delta: 4 },
          { target: "meters.linCheTrust", delta: 4 },
          { target: "meters.riskAlert", delta: -3 },
          { target: "process.riskListQuality", delta: 6 },
          { target: "meters.qinFangApproval", delta: -1 },
        ],
        flags: ["used_conservative_data"],
        memories: [
          "你把数据口径风险放在结论前面，后续适合走稳健研究或风控路线。",
        ],
        routeTags: ["risk", "steady"],
      },
      {
        id: "W1_T3_C",
        label: "同时列出并解释差异",
        tone: "不回避冲突，把它变成判断成熟度的一部分。",
        immediateText:
          "这是最费时间的做法，但报告突然变得专业。你没有把不确定性藏起来，而是给了验证路径。",
        effects: [
          { target: "abilities.research", delta: 5 },
          { target: "abilities.riskControl", delta: 5 },
          { target: "meters.linCheTrust", delta: 6 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "process.reportQuality", delta: 8 },
          { target: "process.riskListQuality", delta: 8 },
          { target: "meters.pressure", delta: 5 },
        ],
        flags: ["explained_data_conflict"],
        memories: [
          "你展示了成熟判断：不是假装确定，而是说明不确定如何影响仓位和验证。",
        ],
        futureHooks: ["W2_CAUTIOUS_BUY_BONUS"],
        routeTags: ["research", "risk"],
      },
      {
        id: "W1_T3_D",
        label: "忽略冲突，赶完报告",
        tone: "先交付，别让一个口径问题拖垮整体。",
        immediateText:
          "你准时交了报告，但这个问题被埋在地板下。它不会立刻爆炸，只会在被追问时让房间变冷。",
        effects: [
          { target: "process.reportCompleteness", delta: 4 },
          { target: "meters.pressure", delta: -4 },
          { target: "meters.riskAlert", delta: 10 },
          { target: "process.mistakeRate", delta: 8 },
          { target: "meters.linCheTrust", delta: -3 },
        ],
        flags: ["ignored_data_conflict"],
        memories: [
          "如果晨会被问到口径差异，Offer 进度和林澈信任会受到额外打击。",
        ],
        futureHooks: ["W1_DATA_CONFLICT_EXPOSED"],
        routeTags: ["grey"],
      },
      {
        id: "W1_T3_E",
        label: "找陈默核对资料",
        tone: "把问题摊开，请细节最扎实的人一起看。",
        immediateText:
          "陈默帮你定位了口径差异：一个是终端市场，一个是芯片模组出货。你没有获得最大短期高光，但得到了一条长期支援线。",
        effects: [
          { target: "npcs.chenMo.affinity", delta: 5 },
          { target: "meters.teammateTrust", delta: 4 },
          { target: "abilities.collaboration", delta: 3 },
          { target: "process.riskListQuality", delta: 5 },
          { target: "meters.pressure", delta: 8 },
        ],
        flags: ["chen_mo_helped_data_check"],
        npcInteractions: [
          {
            npc: "chenMo",
            type: "cooperate",
            memory: "玩家在资料冲突时找陈默共同核对，没有把风险问题甩给他。",
          },
        ],
        memories: [
          "陈默记得你愿意共同核验资料。第 2 周风险识别、第 3 周互助和第 4 周答辩都有潜在回报。",
        ],
        futureHooks: ["W2_CHEN_MO_RISK_SUPPORT", "W3_TEAMMATE_SUPPORT"],
        routeTags: ["team", "risk"],
      },
      {
        id: "W1_T3_F",
        label: "请梁若安确认引用边界",
        tone: "把数据冲突当成合规和责任边界问题处理。",
        immediateText:
          "梁若安帮你把“市场空间”改成“在该口径下的可比市场规模”。少了一点冲击力，多了一层职业安全垫。",
        effects: [
          { target: "npcs.liangRuoan.affinity", delta: 6 },
          { target: "abilities.riskControl", delta: 4 },
          { target: "abilities.professionalEthics", delta: 3 },
          { target: "meters.riskAlert", delta: -5 },
          { target: "process.riskListQuality", delta: 6 },
          { target: "process.presentationReadiness", delta: -2 },
        ],
        flags: ["liang_ruoan_compliance_boundary"],
        npcInteractions: [
          {
            npc: "liangRuoan",
            type: "cooperate",
            memory: "玩家请梁若安确认引用边界，并愿意牺牲一点表达冲击力换取合规稳健。",
          },
        ],
        memories: [
          "梁若安记得你愿意守边界。后续她更可能主动提醒合规措辞。",
        ],
        futureHooks: ["W2_LIANG_RUOAN_COMPLIANCE_SUPPORT"],
        routeTags: ["risk", "team"],
      },
    ],
  },
  {
    id: "W1_T4_MORNING_REPORT",
    week: 1,
    day: 3,
    taskNo: 4,
    title: "第一次晨会汇报",
    subtitle: "5 分钟汇报，5 分钟追问",
    scene:
      "9 点整，投屏亮起。你的报告第一页停在恒曜资本的蓝黑色模板上。林澈抱着手臂，秦放看着时间，江晚晴观察所有人的反应。",
    speaker: "林澈",
    quote: "你先说结论。我们不缺背景，缺判断。",
    choices: [
      {
        id: "W1_T4_A",
        label: "结论清楚，风险明确",
        tone: "先说能不能投，再说为什么和错在哪里。",
        immediateText:
          "五分钟结束时，林澈没有打断你。你把机会和风险都放上桌，导师组终于把你当成一个能被追问的人。",
        effects: [
          { target: "meters.offerProgress", delta: 10 },
          { target: "meters.linCheTrust", delta: 10 },
          { target: "abilities.expression", delta: 3 },
          { target: "process.reportQuality", delta: 5 },
          { target: "process.presentationReadiness", delta: 4 },
        ],
        flags: ["w1_report_clear_and_risky"],
        npcInteractions: [
          {
            npc: "shenZhiyi",
            type: "support",
            memory: "玩家晨会结论清楚且风险明确，沈知意认为这是可尊重的研究表达。",
          },
        ],
        memories: [
          "沈知意开始重视你，后续可能形成专业竞争关系。",
        ],
        futureHooks: ["W2_PROFESSIONAL_COMPETITION"],
        routeTags: ["research", "risk"],
      },
      {
        id: "W1_T4_B",
        label: "资料很多，但判断模糊",
        tone: "用完整度保护自己，避免观点被打穿。",
        immediateText:
          "你讲得很满，导师却很难抓住一句可以评价的判断。林澈的问题很轻，但扣分很重：你到底建议什么？",
        effects: [
          { target: "process.reportCompleteness", delta: 5 },
          { target: "meters.offerProgress", delta: 2 },
          { target: "meters.linCheTrust", delta: -3 },
          { target: "process.presence", delta: -2 },
        ],
        flags: ["w1_report_material_no_judgment"],
        memories: [
          "如果第二周继续无判断，会被贴上“学生思维”标签。",
        ],
        routeTags: ["steady"],
      },
      {
        id: "W1_T4_C",
        label: "表达流畅，但细节空",
        tone: "让会议室先记住你，再处理细节。",
        immediateText:
          "你讲得漂亮，许嘉然甚至露出认可的笑。但林澈追问第二个细节时，漂亮开始变成危险。",
        effects: [
          { target: "abilities.expression", delta: 4 },
          { target: "process.presentationReadiness", delta: 6 },
          { target: "meters.linCheTrust", delta: -6 },
          { target: "npcs.xuJiaran.affinity", delta: 3 },
          { target: "meters.riskAlert", delta: 5 },
        ],
        flags: ["w1_report_smooth_but_thin"],
        npcInteractions: [
          {
            npc: "xuJiaran",
            type: "support",
            memory: "玩家晨会表达流畅，许嘉然认可玩家的展示能力。",
          },
        ],
        memories: [
          "许嘉然认可你的展示能力；导师则开始怀疑内容厚度。",
        ],
        futureHooks: ["W3_SHOWCASE_ROUTE_DOUBLE_PENALTY"],
        routeTags: ["showcase"],
      },
      {
        id: "W1_T4_D",
        label: "承认不确定，并给验证路径",
        tone: "把不确定变成风控计划，而不是弱点。",
        immediateText:
          "你没有假装所有问题都已解决。林澈点了一下头，江晚晴也记下了“成熟稳定”四个字。",
        effects: [
          { target: "abilities.riskControl", delta: 5 },
          { target: "meters.linCheTrust", delta: 6 },
          { target: "meters.jiangWanqingReview", delta: 5 },
          { target: "meters.offerProgress", delta: 7 },
          { target: "meters.riskAlert", delta: -4 },
        ],
        flags: ["w1_admitted_uncertainty_with_plan"],
        npcInteractions: [
          {
            npc: "liangRuoan",
            type: "support",
            memory: "玩家在晨会承认不确定并给出验证路径，梁若安认为玩家有边界感。",
          },
        ],
        memories: [
          "江晚晴认为你成熟稳定。第 3 周小组冲突时，如果选择协调会额外加分。",
        ],
        futureHooks: ["W3_TEAM_COORDINATION_BONUS"],
        routeTags: ["risk", "team"],
      },
      {
        id: "W1_T4_E",
        label: "被追问后慌乱，但周末复盘",
        tone: "这次没守住，但马上补救。",
        immediateText:
          "你在追问中短暂失序，会议室安静了一秒。周末你补了一份复盘备忘录，虽然不能抹掉失误，但至少让导师看到你会修正。",
        effects: [
          { target: "meters.pressure", delta: 10 },
          { target: "process.mistakeRate", delta: 6 },
          { target: "meters.offerProgress", delta: -2 },
          { target: "meters.linCheTrust", delta: 2 },
          { target: "meters.pressure", delta: -5 },
          { target: "abilities.stressResistance", delta: 2 },
        ],
        flags: ["w1_report_panic_then_review"],
        memories: [
          "林澈不喜欢失误，但认可你没有逃避。第二周压力初始影响被部分修复。",
        ],
        routeTags: ["pressure"],
      },
    ],
  },
];
