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
        const chance =
          action.cooperationChance <= 1
            ? Math.round(action.cooperationChance * 100)
            : Math.round(action.cooperationChance);

        return {
          ...action,
          npcName: action.npcName || profile.name,
          actionKind: action.actionKind || "observe",
          choiceLabel: action.choiceLabel || "保持观察",
          publicReason: action.publicReason || profile.defaultActions[event.id].publicReason,
          dialogue: action.dialogue || profile.defaultActions[event.id].dialogue,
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
