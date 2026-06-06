import { useEffect, useMemo, useState } from "react";
import {
  abilityLabels,
  choose,
  clearSave,
  continueAfterSettlement,
  createInitialState,
  formatEffect,
  getCurrentEvent,
  getCurrentWeek,
  getWeekProgress,
  getWeekSubtitle,
  loadState,
  meterLabels,
  processLabels,
  replaceInternActionsForChoice,
  saveState,
} from "./game/engine";
import { requestDeepSeekInternActions } from "./game/llmClient";
import { internProfiles } from "./data/interns";
import type {
  Choice,
  ChoiceRecord,
  GameEvent,
  GameState,
  InternAction,
  NumericEffect,
  NpcKey,
  Settlement,
} from "./game/types";

export const App = () => {
  const [state, setState] = useState<GameState>(() => loadState() ?? createInitialState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const currentEvent = state.weekComplete ? undefined : getCurrentEvent(state);
  const lastRecord = state.history[state.history.length - 1];
  const routePreview = state.settlement?.routeName ?? "形成中";
  const currentWeek = getCurrentWeek(state);
  const weekProgress = getWeekProgress(state);

  const handleChoice = (choice: Choice) => {
    setState((current) => {
      const event = getCurrentEvent(current);
      const next = choose(current, choice);

      void requestDeepSeekInternActions(next, event, choice).then((actions) => {
        if (actions?.length) {
          setState((latest) =>
            replaceInternActionsForChoice(latest, event.id, choice.id, actions),
          );
        }
      });

      return next;
    });
  };

  const handleRestart = () => {
    clearSave();
    setState(createInitialState());
  };

  const handleContinue = () => {
    setState((current) => continueAfterSettlement(current));
  };

  return (
    <main className="app-shell">
      <header className="top-bar">
        <div>
          <p className="eyebrow">HENGYAO CAPITAL // INTERN OS</p>
          <h1>恒曜资本：Offer 之后</h1>
        </div>
        <button className="pixel-button danger" type="button" onClick={handleRestart}>
          重新开始
        </button>
      </header>

      <section className="hud-grid" aria-label="游戏状态">
        <HudTile
          label="周次"
          value={`第 ${currentWeek} 周`}
          sub={getWeekSubtitle(currentWeek)}
        />
        <HudTile
          label="任务进度"
          value={`${weekProgress.current} / ${weekProgress.total}`}
          sub={state.gameComplete ? "当前版本完成" : state.weekComplete ? "周结算" : "进行中"}
        />
        <HudTile
          label="成长线"
          value={routePreview}
          sub={`记忆 ${state.memories.length} 条`}
        />
        <HudTile
          label="裁决模式"
          value="规则固定"
          sub="LLM 仅可提交行动"
        />
      </section>

      <div className="main-grid">
        <aside className="left-column">
          <Panel title="核心进度">
            <MetricList
              entries={Object.entries(meterLabels).map(([key, label]) => ({
                label,
                value: state.meters[key as keyof GameState["meters"]],
                alert: key === "riskAlert" || key === "pressure",
              }))}
            />
          </Panel>

          <Panel title="能力条">
            <MetricList
              compact
              entries={Object.entries(abilityLabels).map(([key, label]) => ({
                label,
                value: state.abilities[key as keyof GameState["abilities"]],
              }))}
            />
          </Panel>
        </aside>

        <section className="center-column">
          {currentEvent ? (
            <EventPanel event={currentEvent} onChoose={handleChoice} />
          ) : (
            <SettlementPanel
              settlement={state.settlement}
              onContinue={handleContinue}
            />
          )}

          {lastRecord && <FeedbackPanel record={lastRecord} />}
          {lastRecord?.internActions.length ? (
            <InternActionsPanel actions={lastRecord.internActions} />
          ) : null}
        </section>

        <aside className="right-column">
          <Panel title="过程指标">
            <MetricList
              compact
              entries={Object.entries(processLabels).map(([key, label]) => ({
                label,
                value: state.process[key as keyof GameState["process"]],
                alert: key === "creditTheftRisk" || key === "mistakeRate",
              }))}
            />
          </Panel>

          <Panel title="实习生关系">
            <div className="npc-list">
              {Object.entries(state.npcs).map(([key, npc]) => (
                <article className="npc-row" key={key}>
                  <div>
                    <strong>{npc.name}</strong>
                    <span>{npc.archetype}</span>
                  </div>
                  <PixelBar value={npc.affinity} label="好感" />
                  <small>
                    记忆 {npc.memories.length} 条 / 合作倾向 {npc.cooperationBias}
                  </small>
                </article>
              ))}
            </div>
          </Panel>

          <PromptSummaryPanel />
        </aside>
      </div>

      <footer className="bottom-log">
        <Panel title="选择记录">
          <History records={state.history} />
        </Panel>
      </footer>
    </main>
  );
};

const HudTile = ({ label, value, sub }: { label: string; value: string; sub: string }) => (
  <article className="hud-tile">
    <span>{label}</span>
    <strong>{value}</strong>
    <small>{sub}</small>
  </article>
);

const Panel = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="panel">
    <div className="panel-title">{title}</div>
    {children}
  </section>
);

const EventPanel = ({
  event,
  onChoose,
}: {
  event: GameEvent;
  onChoose: (choice: Choice) => void;
}) => (
  <Panel title={`任务 ${event.taskNo} // ${event.title}`}>
    <div className="scene-header">
      <div>
        <p className="eyebrow">{event.subtitle}</p>
        <h2>{event.title}</h2>
      </div>
      <span className="day-chip">DAY {event.day}</span>
    </div>

    <p className="scene-text">{event.scene}</p>

    <blockquote className="quote">
      <span>{event.speaker}</span>
      {event.quote}
    </blockquote>

    <div className="choice-grid">
      {event.choices.map((choice) => (
        <button
          className="choice-button"
          key={choice.id}
          type="button"
          onClick={() => onChoose(choice)}
        >
          <strong>{choice.label}</strong>
          <span>{choice.tone}</span>
        </button>
      ))}
    </div>
  </Panel>
);

const FeedbackPanel = ({ record }: { record: ChoiceRecord }) => (
  <Panel title="即时反馈">
    <div className="feedback">
      <div className="feedback-main">
        <span>{record.eventTitle}</span>
        <strong>{record.choiceLabel}</strong>
        <p>{record.immediateText}</p>
      </div>
      <EffectList effects={record.effects} />
      {record.memories.length > 0 && (
        <div className="memory-strip">
          {record.memories.map((memory) => (
            <p key={memory}>{memory}</p>
          ))}
        </div>
      )}
    </div>
  </Panel>
);

const InternActionsPanel = ({ actions }: { actions: InternAction[] }) => (
  <Panel title="LLM 实习生行动">
    <div className="action-list">
      {actions.map((action) => (
        <article className="action-row" key={action.npc}>
          <div className="action-head">
            <strong>{action.npcName}</strong>
            <span>{action.source === "deepseek" ? "DeepSeek" : "Mock"}</span>
          </div>
          <div className="action-choice">
            <span>{action.choiceLabel}</span>
            <em>合作概率 {action.cooperationChance}%</em>
          </div>
          <p>{action.publicReason}</p>
          <blockquote>{action.dialogue}</blockquote>
          {action.memoryUsed && <small>记忆调用：{action.memoryUsed}</small>}
        </article>
      ))}
    </div>
  </Panel>
);

const PromptSummaryPanel = () => (
  <Panel title="实习生提示词摘要">
    <div className="prompt-list">
      {(Object.keys(internProfiles) as NpcKey[]).map((key) => {
        const profile = internProfiles[key];
        return (
          <details key={key}>
            <summary>{profile.name}</summary>
            <p>{profile.personality}</p>
            <p>{profile.communicationStyle}</p>
          </details>
        );
      })}
    </div>
  </Panel>
);

const SettlementPanel = ({
  settlement,
  onContinue,
}: {
  settlement?: Settlement;
  onContinue: () => void;
}) => {
  if (!settlement) {
    return null;
  }

  return (
    <Panel title={settlement.title}>
      <div className="settlement">
        <p className="eyebrow">WEEK {settlement.week} RESULT</p>
        <h2>{settlement.rankLabel}</h2>
        <p>{settlement.offerText}</p>
        <p>{settlement.mentorReview}</p>
        <div className="settlement-grid">
          <ResultBox
            title={settlement.week === 4 ? "最终评估" : "当前路线"}
            items={[
              settlement.routeName,
              ...(settlement.finalScore !== undefined
                ? [`综合评分 ${settlement.finalScore}`]
                : []),
              ...(settlement.destination
                ? [`职业去向：${settlement.destination}`]
                : []),
            ]}
          />
          <ResultBox
            title="解锁"
            items={settlement.unlocked.length ? settlement.unlocked : ["暂无额外解锁"]}
          />
          <ResultBox
            title="风险"
            items={settlement.warnings.length ? settlement.warnings : ["本周无显著预警"]}
          />
        </div>
        {settlement.canContinue ? (
          <button className="pixel-button continue" type="button" onClick={onContinue}>
            进入第 {settlement.week + 1} 周
          </button>
        ) : (
          <div className="version-end">
            {getVersionEndText(settlement.week)}
          </div>
        )}
      </div>
    </Panel>
  );
};

const getVersionEndText = (week: number) => {
  if (week >= 4) {
    return "本局已完成。你可以重新开始，尝试不同成长线与 Offer 结局。";
  }

  if (week >= 3) {
    return "当前版本到第 3 周结算。下一步将进入终极答辩与 Offer Night。";
  }

  return `当前版本到第 ${week} 周结算。下一步将进入小组组合竞赛。`;
};

const ResultBox = ({ title, items }: { title: string; items: string[] }) => (
  <div className="result-box">
    <strong>{title}</strong>
    {items.map((item) => (
      <span key={item}>{item}</span>
    ))}
  </div>
);

const MetricList = ({
  entries,
  compact = false,
}: {
  entries: Array<{ label: string; value: number; alert?: boolean }>;
  compact?: boolean;
}) => (
  <div className={compact ? "metric-list compact" : "metric-list"}>
    {entries.map((entry) => (
      <div className="metric-row" key={entry.label}>
        <PixelBar value={entry.value} label={entry.label} alert={entry.alert} />
      </div>
    ))}
  </div>
);

const PixelBar = ({
  value,
  label,
  alert = false,
}: {
  value: number;
  label: string;
  alert?: boolean;
}) => {
  const width = `${Math.max(0, Math.min(100, value))}%`;
  return (
    <div className="pixel-bar" aria-label={`${label} ${value}`}>
      <div className="bar-label">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="bar-track">
        <span className={alert ? "bar-fill alert" : "bar-fill"} style={{ width }} />
      </div>
    </div>
  );
};

const EffectList = ({ effects }: { effects: NumericEffect[] }) => {
  const formatted = useMemo(() => effects.map(formatEffect), [effects]);

  return (
    <div className="effect-list">
      {formatted.map((effect) => (
        <span key={effect}>{effect}</span>
      ))}
    </div>
  );
};

const History = ({ records }: { records: ChoiceRecord[] }) => {
  if (!records.length) {
    return <p className="empty-log">等待第一条职业判断。</p>;
  }

  return (
    <ol className="history-list">
      {records.map((record) => (
        <li key={record.eventId}>
          <span>{record.eventTitle}</span>
          <strong>{record.choiceLabel}</strong>
        </li>
      ))}
    </ol>
  );
};
