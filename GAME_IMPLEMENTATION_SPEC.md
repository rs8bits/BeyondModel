# 游戏实现规格

本文档用于把现有剧本转成可开发、可测试、可扩展的游戏系统。

当前实现状态：四周实习主线、NPC 记忆行动、周结算和 Offer Night 六类结局均已接入。

## 1. 核心架构

游戏由三层构成：

1. 规则层：确定状态、数值、条件、选择后果、周结算和最终结局；
2. 内容层：保存周、日、任务、事件、选择、后续闭环和角色设定；
3. 控制层：统一接收玩家、人类协作者和 LLM 实习生的行动提交；
4. 表现层：前端 UI 与 LLM 生成的 NPC 对话文本。

规则层拥有最终裁决权。内容层提供可读数据。表现层只负责让体验更自然、更有沉浸感。

## 2. 游戏循环

一局游戏的标准流程：

1. 初始化玩家状态；
2. 进入第 1 周第 1 个工作日；
3. 展示当天任务和行动点；
4. 当前席位控制器提交行动或进入剧情事件；
5. 当前席位控制器做选择；
6. 规则引擎应用即时效果；
7. 写入 flag、记忆和后续影响；
8. LLM 或 mock 生成 NPC 反应；
9. 保存快照；
10. 推进到下一事件、下一天或周结算；
11. 第 4 周完成后进入 Offer Night。

## 3. 核心状态

### 玩家能力值

全部范围为 0 到 100。

- `research`: 研究能力；
- `trading`: 交易判断；
- `risk_control`: 风控意识；
- `expression`: 表达能力；
- `collaboration`: 协作能力；
- `stress_resistance`: 抗压能力；
- `workplace_judgment`: 职场判断；
- `professional_ethics`: 职业底线。

### 关键进度条

全部范围为 0 到 100，特殊值另行说明。

- `offer_progress`: Offer 进度；
- `risk_alert`: 风险警戒；
- `pressure`: 当前压力；
- `lin_che_trust`: 林澈信任度；
- `qin_fang_approval`: 秦放认可度；
- `jiang_wanqing_review`: 江晚晴评价值；
- `zhou_yuanshan_attention`: 周远山关注度；
- `teammate_trust`: 队友信任值；
- `intern_rank`: 实习排名，可用 `low`、`middle`、`high`、`top` 表示。

### NPC 关系

每名 NPC 保存：

- `affinity`: 好感或信任；
- `pressure`: NPC 当前压力；
- `rank_pressure`: 排名压力；
- `memories`: 与玩家相关的关键记忆；
- `stance`: 当前对玩家的态度；
- `flags`: 特殊状态，例如“可能抢主讲”、“愿意补充证据”。

核心 NPC：

- `shen_zhiyi`;
- `gu_jingming`;
- `xu_jiaran`;
- `chen_mo`;
- `liang_ruoan`。

### 实习生席位

每个实习生都作为一个 actor 保存。主角、NPC 实习生、人类协作者和 LLM 实习生使用同一套状态结构。

- `actor_id`: 实习生 ID；
- `display_name`: 显示名称；
- `role_type`: `player_character`、`intern_npc` 或 `observer`；
- `controller_type`: `local_player`、`remote_human`、`llm`、`mock_llm` 或 `scripted`；
- `public_profile`: 公开履历和性格标签；
- `private_state`: 仅规则引擎可见的隐藏状态；
- `visible_state`: 该控制器可见的状态；
- `choice_history`: 已提交行动；
- `llm_policy`: LLM 扮演时使用的人设、目标和边界。

控制器只能提交行动和对话意图。最终效果由规则引擎根据事件、条件和状态统一裁决。

### 任务过程指标

这些指标不一定直接展示给玩家，但会影响判定。

- `report_completeness`: 报告完整度；
- `report_quality`: 报告质量；
- `valuation_confidence`: 估值可信度；
- `risk_list_quality`: 风险清单质量；
- `presentation_readiness`: 汇报呈现准备度；
- `group_contribution`: 组内贡献；
- `presence`: 存在感；
- `credit_theft_risk`: 被抢功概率；
- `mistake_rate`: 失误率。

## 4. 内容数据模型

建议每个事件使用结构化数据保存，而不是写死在组件中。

示例：

```json
{
  "id": "W1_T1_BREAK_ICE",
  "week": 1,
  "day": 1,
  "type": "story_choice",
  "title": "入职破冰",
  "scene": "恒曜资本 37 层会议室。八名实习生围坐在长桌两侧。",
  "speaker": "jiang_wanqing",
  "choices": [
    {
      "id": "W1_T1_A",
      "label": "强调名校、奖项和过往实习",
      "immediate_effects": [
        { "target": "expression", "delta": 2 },
        { "target": "npc.xu_jiaran.affinity", "delta": 2 },
        { "target": "jiang_wanqing_review", "delta": -2 }
      ],
      "flags": [
        "xu_jiaran_sees_player_as_showcase_rival",
        "jiang_notes_player_showmanship"
      ],
      "future_hooks": [
        "W3_XU_JIARAN_MAIN_SPEAKER_CONFLICT"
      ],
      "route_tags": ["showcase"]
    }
  ]
}
```

## 5. 效果系统

效果类型：

- `stat_delta`: 修改玩家能力值或进度条；
- `relationship_delta`: 修改导师或 NPC 关系；
- `flag_set`: 设置长期 flag；
- `flag_clear`: 清除 flag；
- `memory_add`: 写入 NPC 记忆；
- `unlock_event`: 解锁支线事件；
- `lock_event`: 锁定或跳过事件；
- `chance_delta`: 修改概率型风险，例如被抢功概率；
- `conditional_effect`: 条件满足时应用额外效果。

所有数值变化必须经过 clamp，不能超过定义范围。

## 6. 控制器系统

控制器用于决定某个实习生席位在当前事件中的行动。

控制器类型：

- `local_player`：本地玩家通过 UI 操作；
- `remote_human`：预留给后续多人或同屏协作；
- `llm`：由 DeepSeek 根据可见信息选择行动；
- `mock_llm`：无 API Key 时使用固定策略或模板；
- `scripted`：关键教学局或测试局使用固定脚本。

运行模式：

- `single_player`：主角由玩家控制，其他实习生由 LLM、mock 或脚本控制；
- `mixed_seats`：多个实习生由人类控制，其余由 LLM 控制；
- `full_llm_simulation`：全部实习生由 LLM 或 mock 控制，玩家只观察、暂停、复盘或调整导演参数。

控制器提交格式：

```json
{
  "actor_id": "player",
  "event_id": "W1_T1_BREAK_ICE",
  "choice_id": "W1_T1_B",
  "dialogue_intent": "强调研究兴趣和长期目标",
  "reasoning_summary": "希望建立深度研究型定位"
}
```

规则：

- 控制器不能直接提交数值变化；
- 控制器不能声明结局；
- LLM 控制器只能看到该 actor 合理可见的信息；
- 同一事件中多个 actor 的行动需要先收集，再由规则引擎按事件规则结算；
- 冲突事件必须保留玩家反制空间。

## 7. 条件系统

条件示例：

```json
{
  "all": [
    { "stat": "risk_control", "gte": 55 },
    { "flag": "has_complete_risk_plan", "is": true }
  ]
}
```

支持：

- `all`;
- `any`;
- `not`;
- `stat gte/lte/eq`;
- `flag is`;
- `choice_taken`;
- `relationship gte/lte`;
- `route_tag_count`。

条件系统用于：

- 展示可选项；
- 触发追问；
- 计算周结算；
- 判断结局；
- 决定 NPC 是否支援或对抗玩家。

## 8. 周结算

每周结算需要产出：

- 当前 Offer 进度评价；
- 当前风险警戒评价；
- 导师评价摘要；
- NPC 态度变化；
- 下周新增压力或解锁机会；
- 玩家当前成长线倾向。

第 1 周示例：

- `offer_progress >= 18`：进入安全观察区；
- `offer_progress between 10 and 17`：中游；
- `offer_progress < 10`：低排名观察；
- `lin_che_trust >= 30`：解锁导师单独点评；
- `risk_alert >= 25`：第 2 周答辩追问更严格。

## 9. 最终结局优先级

多个结局条件同时满足时，需要稳定优先级。

建议优先级：

1. 淘汰：`risk_alert >= 90` 或 `offer_progress < 50`；
2. 灰色 Offer：`offer_progress >= 75` 且 `professional_ethics <= 35` 且 `risk_alert < 90`；
3. 特别 Offer：`offer_progress >= 90` 且 `zhou_yuanshan_attention >= 50` 且 `risk_alert < 50` 且 `professional_ethics >= 70`；
4. 正式 Offer：`offer_progress >= 75` 且 `risk_alert < 70` 且至少两名导师认可；
5. 候补 Offer：`offer_progress` 在 60 到 74 且 `professional_ethics >= 45` 且至少一名导师推荐；
6. 未获 Offer 但获推荐：`offer_progress` 在 50 到 59 且 `professional_ethics >= 60` 且林澈或江晚晴认可。

## 10. LLM NPC 规格

### 输入

LLM 每次只接收必要上下文：

- 当前事件；
- 当前 actor 可见的选项；
- 当前 actor 可见的状态；
- NPC 人设；
- NPC 当前压力、好感、排名压力；
- 已公开的关键记忆；
- 本次允许输出的行为类型。

不得传入：

- 未公开的后续剧情；
- 最终结局条件；
- 玩家隐藏 flag；
- 其他 NPC 的私密状态。

### 输出

LLM 输出必须是 JSON，建议结构：

```json
{
  "npc_id": "xu_jiaran",
  "visible_reaction": "他笑了一下，把文件夹合上，语气仍然客气，但明显多了一点试探。",
  "dialogue": "这个角度挺好，我可以参考你的表格结构吗？",
  "mood": "probing",
  "memory_note": "玩家在入职破冰中强调展示和过往经历，许嘉然将其视为同类竞争者。",
  "suggested_followup_type": "soft_competition"
}
```

后端只接受：

- `visible_reaction`;
- `dialogue`;
- `mood`;
- `memory_note`;
- `suggested_followup_type`。

后端不接受 LLM 输出的数值变更、结局变更或强制剧情推进。

当 LLM 扮演实习生席位时，输出必须是行动建议 JSON：

```json
{
  "actor_id": "xu_jiaran",
  "event_id": "W1_T2_REPORT_ROUTE",
  "choice_id": "W1_T2_D",
  "dialogue_intent": "强调展示包装，希望获得主讲机会",
  "public_reason": "我觉得第一份报告需要让导师快速记住我们。",
  "mood": "confident"
}
```

后端只读取 `choice_id` 和允许展示的表达字段，实际后果仍由规则引擎计算。

### 回退

以下情况必须使用本地模板回退：

- LLM 输出不是合法 JSON；
- 输出包含未授权字段；
- NPC 预知未来；
- NPC 修改分数；
- NPC 无理由陷害玩家；
- 输出与角色边界冲突。

## 11. UI 规格

第一版建议 6 个主要界面：

1. 总览：日期、周主题、行动点、Offer 进度、风险警戒、压力；
2. 行动规划：每天 3 点或周末 2 点行动点；
3. 剧情事件：场景、人物、选择、即时反馈；
4. 关系网络：导师评价、NPC 好感、关键记忆；
5. 报告准备：投资逻辑、进场计划、风险预案、表达呈现、关系沟通；
6. 结算：周结算、最终 Offer Night、成长线复盘。

后续混合席位模式需要增加：

- 席位配置界面；
- 人类和 LLM 控制标记；
- 自动推进、暂停和单步模拟；
- 全 LLM 跑局复盘视图。

视觉方向：

- 职场投研系统感；
- 信息密度适中；
- 少用花哨装饰；
- 状态变化清楚；
- 玩家要感到自己是在压力下做职业判断。

## 12. 存档规格

每个存档保存：

- `save_id`;
- `created_at`;
- `updated_at`;
- `current_week`;
- `current_day`;
- `current_event_id`;
- `game_state`;
- `actor_seats`;
- `controller_config`;
- `choice_history`;
- `npc_memories`;
- `unlocked_events`;
- `completed_events`;
- `settlement_history`;
- `llm_mode`。

存档必须支持：

- 新游戏；
- 继续游戏；
- 删除存档；
- 导出调试快照。

## 13. 内容导入策略

不要一次性把整份剧本转成数据。按以下顺序导入：

1. 第 1 周任务 1：入职破冰；
2. 第 1 周任务 2：确定报告路线；
3. 第 1 周任务 3：资料冲突事件；
4. 第 1 周任务 4：第一次晨会汇报；
5. 第 1 周结算；
6. 第 2 周至第 4 周；
7. Offer Night；
8. 六条成长线画像。

每导入一个任务，都要补齐：

- 事件 ID；
- 选项 ID；
- 即时效果；
- 后续 flag；
- NPC 记忆；
- 结算影响；
- 测试用例。

## 14. 初始数值建议

玩家能力可采用均衡初始值：

- 研究能力：45；
- 交易判断：40；
- 风控意识：40；
- 表达能力：42；
- 协作能力：42；
- 抗压能力：45；
- 职场判断：38；
- 职业底线：70。

关键进度条按剧本：

- Offer 进度：0；
- 风险警戒：0；
- 林澈信任度：20；
- 秦放认可度：10；
- 江晚晴评价值：30；
- 周远山关注度：0；
- 队友信任值：20；
- 实习排名：`middle`。

额外建议：

- 压力初始值：20；
- NPC 好感初始值：20；
- NPC 压力初始值：20 到 35，按人设区分。

## 15. 测试清单

规则引擎：

- 数值 clamp；
- 条件判断；
- flag 触发；
- 事件解锁；
- 周结算；
- 最终结局优先级。

内容：

- 所有事件 ID 唯一；
- 所有选项 ID 唯一；
- 所有效果 target 存在；
- 所有 future hook 指向合法事件或预留事件；
- 所有关键剧情至少有一个闭环。

LLM：

- mock 模式；
- JSON schema 校验；
- 越界回退；
- 角色一致性；
- 隐藏信息隔离。
- LLM 实习生行动只能通过控制器提交；
- 全 LLM 模拟可以稳定跑完第 1 周。

前端：

- 完整第 1 周流程；
- 状态面板更新；
- 存档读档；
- 移动端布局；
- 最终结算展示。
