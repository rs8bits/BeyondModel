# BeyondModel：恒曜资本 Offer 之后

一款由固定规则引擎裁决、LLM 驱动角色行动的 AI 职场生存游戏。

玩家将参加恒曜资本为期四周的实习考察，在研究、交易、风控、表达、协作和职业边界之间持续做出选择。你的决定会改变导师评价、同事关系、风险水平与 Offer 结局。

## 项目特色

- **固定规则裁决**：数值、条件、周结算和最终结局均由规则引擎决定。
- **LLM 实习生**：DeepSeek 根据角色性格、压力、好感和长期记忆生成行动及对话。
- **关系记忆闭环**：帮助、竞争、信息交换和贡献留痕会影响后续合作概率。
- **离线可玩**：未配置 API Key 或模型不可用时，自动使用本地角色策略。
- **像素风工作台**：同时展示剧情、Offer 进度、风险、能力、关系和过程指标。
- **多路线结局**：支持专业稳健、进攻交易、团队协调、表达展示、逆风风控和灰色竞争等成长路线。

## 游戏内容

| 周次 | 主题 | 核心考察 |
| --- | --- | --- |
| 第 1 周 | 入场与光环褪色 | 报告路线、数据冲突、首次晨会 |
| 第 2 周 | 单人股票初筛 | 尽调、信息边界、评级、压力答辩 |
| 第 3 周 | 小组组合竞赛 | 团队角色、组合风格、抢功与协作 |
| 第 4 周 | 终极答辩 | 最终股票、报告取舍、职业定位 |

Offer Night 包含六类结果：

- 特别 Offer
- 正式 Offer
- 候补 Offer
- 未获 Offer 但获得推荐
- 灰色 Offer
- 淘汰

## 技术架构

```text
React + TypeScript + Vite
        |
        | 结构化事件与玩家选择
        v
固定规则引擎  <---->  NPC 关系与长期记忆
        |
        | 仅提交角色行动和自然语言
        v
本地 DeepSeek 代理 / Mock 策略
```

核心原则：LLM 不能直接修改数值、导师评价、主线或结局，只能在规则允许的范围内扮演实习生。

## 快速开始

### 环境要求

- Node.js 18 或更高版本
- Python 3.10 或更高版本

### 安装依赖

```bash
git clone https://github.com/rs8bits/BeyondModel.git
cd BeyondModel

npm install
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

Windows PowerShell 可使用：

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
```

### 启动游戏

```bash
npm run dev
```

浏览器打开：

```text
http://127.0.0.1:5173/
```

不启动 LLM 代理也可以完整游玩，此时实习生使用本地 Mock 策略。

## 启用 DeepSeek

复制环境变量示例：

```bash
cp .env.example .env.local
```

填写本地 `.env.local`：

```bash
DEEPSEEK_API_KEY=your_deepseek_api_key_here
DEEPSEEK_MODEL=deepseek-v4-flash
DEEPSEEK_CHAT_URL=https://api.deepseek.com/chat/completions
```

启动代理：

```bash
npm run llm:proxy
```

健康检查：

```text
http://127.0.0.1:8787/health
```

API Key 仅由本地 Python 代理读取。`.env.local` 已被 Git 忽略，不会发送到前端或提交到仓库。

## 常用命令

```bash
npm run dev        # 启动前端开发服务器
npm run llm:proxy  # 启动 DeepSeek 本地代理
npm run build      # TypeScript 检查与生产构建
npm run preview    # 预览生产构建
```

## 项目结构

```text
src/
  data/
    interns.ts     # 实习生人设、提示词和记忆策略
    week1.ts       # 第一周事件
    week2.ts       # 第二周事件
    week3.ts       # 第三周事件
    week4.ts       # 第四周事件
  game/
    engine.ts      # 状态推进、规则裁决和结局计算
    llmClient.ts   # DeepSeek 代理客户端
    types.ts       # 游戏数据类型
  App.tsx          # 游戏主界面
  styles.css       # 像素风 UI
scripts/
  deepseek_proxy.py
```

更多设计说明：

- [项目设计](PROJECT.md)
- [开发计划](PLAN.md)
- [游戏实现规格](GAME_IMPLEMENTATION_SPEC.md)
- [完整分支剧本](恒曜资本_实习阶段完整分支剧本_闭环修订版.md)

## 当前状态

- 四周实习主线已完整可玩。
- 五名 LLM 实习生具备独立人设、行动风格和长期记忆。
- 六类 Offer Night 结局均已通过浏览器流程验证。
- DeepSeek 不可用时可自动回退到本地策略。

后续计划包括批量自动跑局、数值平衡统计、混合人类席位和全 LLM 观察模式。

## 安全说明

- 不要把真实 API Key 写入源码或提交到 Git。
- 使用 `.env.local` 保存本地密钥。
- 规则引擎始终拥有最终裁决权，模型输出只作为角色行动与文本表现。

## License

当前仓库暂未声明开源许可证。未经授权，请勿将项目内容用于商业发行。
