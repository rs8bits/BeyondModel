import { createInternPromptPayload, internProfiles } from "../data/interns";
import type { Choice, GameEvent, GameState, InternAction, NpcKey } from "./types";

const PROXY_URL = "http://127.0.0.1:8787/api/intern-actions";

export const requestDeepSeekInternActions = async (
  state: GameState,
  event: GameEvent,
  choice: Choice,
): Promise<InternAction[] | undefined> => {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        ...createInternPromptPayload(state, event, choice.label),
        constraints: [
          "所有实习生都是人类角色，不是 AI。",
          "只输出 JSON，不要 Markdown。",
          "不能修改玩家分数、结局、导师评价或隐藏剧情。",
          "每个实习生只能基于当前可见信息选择行动。",
          "如果该实习生对玩家有正向记忆，应提高合作倾向。",
        ],
      }),
    });

    if (!response.ok) {
      return undefined;
    }

    const data = (await response.json()) as { actions?: InternAction[] };
    if (!Array.isArray(data.actions)) {
      return undefined;
    }

    return data.actions
      .filter((action) => Boolean(internProfiles[action.npc as NpcKey]))
      .map((action) => {
        const profile = internProfiles[action.npc as NpcKey];
        const fallback = profile.defaultActions[event.id] ?? {
          actionKind: "observe" as const,
          choiceLabel: "观察局势",
          publicReason: `${profile.name}会根据当前局势调整合作或竞争策略。`,
          dialogue: "我先观察一下这一步的后续影响。",
        };
        const chance =
          action.cooperationChance <= 1
            ? Math.round(action.cooperationChance * 100)
            : Math.round(action.cooperationChance);

        return {
          ...action,
          npcName: action.npcName || profile.name,
          actionKind: action.actionKind || fallback.actionKind,
          choiceLabel: action.choiceLabel || fallback.choiceLabel,
          publicReason: action.publicReason || fallback.publicReason,
          dialogue: action.dialogue || fallback.dialogue,
          cooperationChance: Math.max(0, Math.min(100, chance)),
          source: "deepseek",
        };
      });
  } catch {
    return undefined;
  } finally {
    window.clearTimeout(timeout);
  }
};
