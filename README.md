# 恒曜资本：Offer 之后

AI 模拟职场生存游戏。当前版本已完成四周实习主线与 Offer Night，采用像素风 Web UI。

## 本地运行

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
npm install
npm run dev
```

打开：

```text
http://127.0.0.1:5173/
```

## DeepSeek 实习生代理

前端不会直接保存或暴露 API Key。需要真实 LLM 实习生行动时，在本地创建 `.env.local`：

```bash
DEEPSEEK_API_KEY=your_deepseek_api_key_here
DEEPSEEK_MODEL=deepseek-v4-flash
DEEPSEEK_CHAT_URL=https://api.deepseek.com/chat/completions
```

然后启动代理：

```bash
npm run llm:proxy
```

代理地址：

```text
http://127.0.0.1:8787/health
```

如果代理未启动或 DeepSeek 暂时不可用，游戏会使用本地 mock 实习生行动，规则结算不受影响。

## 当前内容

- 第一周：入场与光环褪色；
- 任务 1：入职破冰；
- 任务 2：确定报告路线；
- 任务 3：资料冲突事件；
- 任务 4：第一次晨会汇报；
- 第 1 周结算；
- 第二周：单人股票初筛；
- 任务 1：选择尽调方向；
- 任务 2：NPC 信息互动；
- 任务 3：投资评级选择；
- 任务 4：压力答辩；
- 第 2 周结算；
- 第三周：小组组合竞赛；
- 任务 1：选择团队角色；
- 任务 2：确定组合风格；
- 任务 3：处理团队冲突；
- 任务 4：小组路演；
- 第 3 周结算；
- 第四周：终极答辩与 Offer Night；
- 任务 1：选择最终股票；
- 任务 2：分配最终准备时间；
- 任务 3：终极答辩；
- 任务 4：回答职业定位；
- 六类 Offer Night 结局；
- 能力、导师评价、NPC 好感、Offer 进度、风险警戒、压力与过程指标；
- 本地存档与重新开始。
- 每名实习生的提示词摘要；
- LLM/mock 实习生行动、公开理由、对话、合作概率和记忆调用。

## 当前边界

- 当前版本为前端规则纵切；
- DeepSeek 通过本地代理启用；
- 规则引擎固定裁决，LLM 只能提交行动或生成表达，不直接改分；
- 四周实习主线已完整导入；
- 混合人类席位和全 LLM 自动跑局仍为后续扩展。
