from __future__ import annotations

import json
import os
import re
import ssl
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
ENV_PATH = ROOT / ".env.local"
HOST = "127.0.0.1"
PORT = 8787


def load_env_file(path: Path) -> None:
    if not path.exists():
        return

    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def read_json_body(handler: BaseHTTPRequestHandler) -> dict[str, Any]:
    length = int(handler.headers.get("Content-Length", "0"))
    raw = handler.rfile.read(length).decode("utf-8")
    return json.loads(raw) if raw else {}


def write_json(handler: BaseHTTPRequestHandler, status: int, payload: dict[str, Any]) -> None:
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.send_header("Access-Control-Allow-Origin", "http://127.0.0.1:5173")
    handler.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    handler.send_header("Access-Control-Allow-Headers", "Content-Type")
    handler.end_headers()
    handler.wfile.write(body)


def extract_json(text: str) -> dict[str, Any]:
    cleaned = text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?", "", cleaned).strip()
        cleaned = re.sub(r"```$", "", cleaned).strip()

    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        match = re.search(r"\{.*\}", cleaned, flags=re.S)
        if not match:
            raise
        return json.loads(match.group(0))


def build_prompt(payload: dict[str, Any]) -> list[dict[str, str]]:
    system = (
        "你是《恒曜资本：Offer 之后》的实习生行动导演。"
        "所有实习生都是人类角色，不是 AI。"
        "你只能为每名实习生提交行动选择、公开理由、对话和合作概率。"
        "你不能修改玩家分数、导师评价、结局、隐藏剧情或规则裁决。"
        "你必须根据每个实习生的人设、当前好感、压力、合作记忆来决定行动。"
        "如果玩家刚刚与某实习生合作且好感/记忆为正，该实习生后续更可能主动合作。"
        "输出必须是严格 JSON，格式为："
        "{\"actions\":[{\"npc\":\"shenZhiyi\",\"npcName\":\"沈知意\",\"eventId\":\"...\","
        "\"actionKind\":\"cooperate|support|compete|independent|risk_check|polish|observe\","
        "\"choiceLabel\":\"...\",\"publicReason\":\"...\",\"dialogue\":\"...\","
        "\"cooperationChance\":0,\"memoryUsed\":\"...\",\"source\":\"deepseek\"}]}"
    )
    user = json.dumps(payload, ensure_ascii=False)
    return [
        {"role": "system", "content": system},
        {"role": "user", "content": user},
    ]


def call_deepseek(payload: dict[str, Any]) -> dict[str, Any]:
    api_key = os.environ.get("DEEPSEEK_API_KEY")
    if not api_key:
        raise RuntimeError("DEEPSEEK_API_KEY is not configured")

    chat_url = os.environ.get(
        "DEEPSEEK_CHAT_URL", "https://api.deepseek.com/chat/completions"
    )
    model = os.environ.get("DEEPSEEK_MODEL", "deepseek-v4-flash")
    body = {
        "model": model,
        "messages": build_prompt(payload),
        "temperature": 0.8,
        "response_format": {"type": "json_object"},
    }
    request = urllib.request.Request(
        chat_url,
        data=json.dumps(body, ensure_ascii=False).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    context = create_ssl_context()

    with urllib.request.urlopen(request, timeout=25, context=context) as response:
        data = json.loads(response.read().decode("utf-8"))

    content = data["choices"][0]["message"]["content"]
    result = extract_json(content)
    actions = result.get("actions")
    if not isinstance(actions, list):
        raise RuntimeError("DeepSeek response does not include actions")
    return {"actions": actions}


def create_ssl_context() -> ssl.SSLContext:
    try:
        import certifi  # type: ignore

        return ssl.create_default_context(cafile=certifi.where())
    except Exception:
        return ssl.create_default_context()


class Handler(BaseHTTPRequestHandler):
    def do_OPTIONS(self) -> None:
        write_json(self, 204, {})

    def do_GET(self) -> None:
        if self.path == "/health":
            write_json(
                self,
                200,
                {
                    "ok": True,
                    "apiKeyConfigured": bool(os.environ.get("DEEPSEEK_API_KEY")),
                    "model": os.environ.get("DEEPSEEK_MODEL", "deepseek-v4-flash"),
                },
            )
            return
        write_json(self, 404, {"error": "not found"})

    def do_POST(self) -> None:
        if self.path != "/api/intern-actions":
            write_json(self, 404, {"error": "not found"})
            return

        try:
            payload = read_json_body(self)
            write_json(self, 200, call_deepseek(payload))
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="replace")
            write_json(self, 502, {"error": "deepseek_http_error", "detail": detail})
        except Exception as exc:
            write_json(self, 503, {"error": "deepseek_unavailable", "detail": str(exc)})

    def log_message(self, format: str, *args: Any) -> None:
        return


def main() -> None:
    load_env_file(ENV_PATH)
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"DeepSeek intern proxy running on http://{HOST}:{PORT}")
    print(f"Model: {os.environ.get('DEEPSEEK_MODEL', 'deepseek-v4-flash')}")
    server.serve_forever()


if __name__ == "__main__":
    main()
