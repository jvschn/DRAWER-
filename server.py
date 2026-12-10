"""DRAWER$ server: serves the web app and proxies AI calls.

Run:  py server.py        then open http://localhost:8000
AI:   GEMINI_API_KEY in .env (free tier, Google AI Studio) or ANTHROPIC_API_KEY (Claude, paid).
      With neither, the app runs in demo mode.
"""
import base64
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).parent / "public"
MODEL = "claude-opus-5-5"

# Load a local .env (KEY=VALUE lines) if present, without overriding real env vars.
_env = Path(__file__).parent / ".env"
if _env.exists():
    for line in _env.read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.strip().startswith("#"):
            k, v = line.split("=", 1)
            if v.strip():
                os.environ.setdefault(k.strip(), v.strip().strip('"'))

PORT = int(os.environ.get("PORT", "8000"))
HOST = os.environ.get("HOST", "127.0.0.1")
SUPABASE = {"url": os.environ.get("SUPABASE_URL", "").strip().rstrip("/"), "anonKey": os.environ.get("SUPABASE_ANON_KEY", "").strip()}
# Accept a dashboard link (supabase.com/dashboard/project/<ref>) and turn it into the project URL.
_m = re.search(r"supabase\.com/dashboard/project/([a-z0-9]+)", SUPABASE["url"])
if _m:
    SUPABASE["url"] = f"https://{_m.group(1)}.supabase.co"
    print(f"Note: SUPABASE_URL was a dashboard link; using {SUPABASE['url']}")
if "service_role" in SUPABASE["anonKey"] or SUPABASE["anonKey"].startswith("sb_secret_"):
    sys.exit("SUPABASE_ANON_KEY looks like a secret/service_role key. Use the anon (publishable) key instead.")

GEMINI_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-3.5-flash-lite").strip()
GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta"
# Free backups used when the main model is busy (checked working on the free tier, Dec 2026).
GEMINI_BACKUPS = [m.strip() for m in os.environ.get("GEMINI_BACKUP_MODELS", "gemini-3.1-flash-lite,gemini-3-flash-preview").split(",") if m.strip()]

try:
    import anthropic
    client = anthropic.Anthropic()
    # Cheap probe: constructing works without creds on some setups, so check explicitly.
    AI_READY = bool(os.environ.get("ANTHROPIC_API_KEY") or os.environ.get("ANTHROPIC_AUTH_TOKEN")
                    or (Path.home() / ".config" / "anthropic").exists())
except Exception as e:  # SDK missing or no credentials
    client = None
    AI_READY = False
    print("Claude SDK not available:", e, file=sys.stderr)

# Gemini (free) wins when its key is set; otherwise Claude; otherwise demo mode.
PROVIDER = "gemini" if GEMINI_KEY else ("claude" if AI_READY else None)
AI_READY = PROVIDER is not None
if PROVIDER == "gemini":
    MODEL = GEMINI_MODEL

SYSTEM = (
    "You are the valuation engine of DRAWER$, a Singapore app that helps people sell, fix, swap, "
    "donate or recycle things they own. Prices are realistic Singapore second-hand (Carousell) prices "
    "in SGD. Use plain, friendly words a child or grandparent understands. Never invent reviews, "
    "ratings or sales. When asked for JSON, reply with one JSON object only: no markdown, no prose."
)

SCAN_PROMPT = """Find up to 12 sellable/reusable items in this photo. Skip walls, fixtures, built-ins and people.
Room hint: {room}
Return JSON: {{"summary": str, "items": [{{
 "name": str (brand + model if visible, else plain name), "brand": str, "model": str,
 "conf": "sure"|"guess"|"unknown"  (how sure you are of brand+model),
 "sub": str (short detail, e.g. "64GB, light scratches"),
 "cat": "phone"|"laptop"|"tablet"|"audio"|"tv"|"console"|"camera"|"appliance"|"furniture"|"lamp"|"fan"|"books"|"clothes"|"toys"|"kitchen"|"bike"|"battery"|"other",
 "room": str, "x": 0-1 centre x, "y": 0-1 centre y, "w": 0-1 width, "h": 0-1 height,
 "cond": "good"|"fair"|"worn"|"broken",
 "low": SGD, "high": SGD (resale range today), "dep": monthly value loss as fraction (e.g. 0.03),
 "kg": weight kg, "co2": kg CO2 to make a new one,
 "timing": short best-time-to-sell tip,
 "fixCost": SGD or null, "fixedValue": SGD value after fix or null, "fix": short fix description or null,
 "hazard": short warning or null (e.g. swollen battery)
}}]}}"""

REPRICE_PROMPT = """Re-price this exact item. Trust the user's brand and model over the photo.
Brand: {brand}\nModel: {model}\nExtra details: {details}\nCurrent guess: {name}, condition {cond}.
Return JSON: {{"name": str, "low": SGD, "high": SGD, "dep": monthly fraction, "kg": number, "co2": number,
"timing": short tip, "note": one line on what sets this model's price}}"""

LABEL_PROMPT = """This is a close-up of a label, sticker or box. Read the brand, model number and any useful details
(capacity, year, size). Return JSON: {"brand": str, "model": str, "details": str}. Use "" if unreadable."""

TEXT_PROMPTS = {
    "listing": "Write a short Carousell-style listing (title line, then 3-5 short lines) for: {ctx}. Singapore English, honest about condition, mention meet-up near MRT. No markdown, no emojis overload.",
    "improve": "Improve this listing so it sells faster. Keep it honest and short. No markdown.\n{ctx}",
    "repair": "Write a beginner repair guide for: {ctx}. Start with one safety line, then parts and cost in SGD, then 4-6 numbered steps, then when to go to a Singapore repair café instead. Plain text, no markdown symbols.",
    "bundle": "Suggest one bundle that would sell for more, from this list of items the user owns: {ctx}. One or two sentences, with an SGD uplift estimate. Plain text.",
    "negotiate": "Suggest a fair counter-offer for this second-hand deal: {ctx}. One or two short sentences with a specific SGD number. Plain text.",
}

NUM_LIMITS = {"low": (0, 20000), "high": (0, 20000), "dep": (0, 0.25), "kg": (0, 500), "co2": (0, 5000),
              "fixCost": (0, 5000), "fixedValue": (0, 20000), "x": (0, 1), "y": (0, 1), "w": (0.03, 1), "h": (0.03, 1)}


def clamp_item(it):
    for k, (lo, hi) in NUM_LIMITS.items():
        if k in it and it[k] is not None:
            try:
                it[k] = max(lo, min(hi, float(it[k])))
            except (TypeError, ValueError):
                it[k] = None if k in ("fixCost", "fixedValue") else lo
    if it.get("high", 0) < it.get("low", 0):
        it["low"], it["high"] = it["high"], it["low"]
    if it.get("conf") not in ("sure", "guess", "unknown"):
        it["conf"] = "unknown"
    if it.get("cond") not in ("good", "fair", "worn", "broken"):
        it["cond"] = "fair"
    for k in ("name", "brand", "model", "sub", "cat", "room", "timing", "fix", "hazard"):
        if it.get(k) is not None:
            it[k] = str(it[k])[:160]
    # Models sometimes write "none", "n/a" or "no hazard" instead of leaving optional fields empty.
    for k in ("fix", "hazard"):
        v = str(it.get(k) or "").strip().lower().rstrip(".")
        if not v or v in ("none", "null", "n/a", "na", "no", "false", "nil", "-", "no hazard", "no hazards", "not applicable", "safe", "none found") or v.startswith("no ") and len(v) < 25:
            it[k] = None
    if not it.get("fix"):
        it["fixCost"] = it["fixedValue"] = None
    return it


def parse_json(text):
    m = re.search(r"\{.*\}", text, re.S)
    if not m:
        raise ValueError("no JSON in reply")
    return json.loads(m.group(0))


class AIError(Exception):
    pass


def _post(url, body):
    req = urllib.request.Request(url, data=json.dumps(body).encode(), method="POST", headers={
        "Content-Type": "application/json", "x-goog-api-key": GEMINI_KEY, "Api-Revision": "2026-05-20"})
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.loads(r.read())


def _gemini_text(resp):
    """Pull the model's text out of an Interactions (steps) or legacy generateContent (candidates) reply."""
    out = []
    for step in resp.get("steps") or []:
        if step.get("type") == "model_output":
            out += [c.get("text", "") for c in step.get("content") or [] if c.get("type") == "text"]
    for cand in resp.get("candidates") or []:
        out += [p.get("text", "") for p in (cand.get("content") or {}).get("parts") or [] if "text" in p]
    if not out and resp.get("output_text"):
        out = [resp["output_text"]]
    return "".join(out)


def ask_gemini(content):
    """Try the main free model, retrying briefly when Google is busy, then fall back to backup free models."""
    parts = [{"type": "text", "text": content}] if isinstance(content, str) else content
    inp = [{"type": "text", "text": b["text"]} if b["type"] == "text" else
           {"type": "image", "data": b["source"]["data"], "mime_type": b["source"]["media_type"]} for b in parts]
    models = [GEMINI_MODEL] + [m for m in GEMINI_BACKUPS if m != GEMINI_MODEL]
    last = "The free AI is busy right now. Please try again in a minute."
    for model in models:
        for attempt in range(2):
            try:
                resp = _post(f"{GEMINI_BASE}/interactions", {"model": model, "system_instruction": SYSTEM, "input": inp})
                text = _gemini_text(resp)
                if text:
                    return text
                last = "The AI sent back an empty answer. Try again."
                break
            except urllib.error.HTTPError as e:
                detail = e.read().decode("utf-8", "replace")[:300]
                if e.code in (401, 403) or "API key" in detail or "API_KEY" in detail:
                    raise AIError("Gemini rejected the key. Check GEMINI_API_KEY in .env.")
                if e.code == 429:
                    last = "The free AI limit is used up for now. Wait a minute and try again."
                    break  # quota is per model, so try the next one
                if e.code in (500, 502, 503, 504):
                    print(f"Gemini {model} busy ({e.code}), retrying", file=sys.stderr)
                    time.sleep(2 + 3 * attempt)
                    continue
                if e.code == 404:
                    print(f"Gemini model {model} not available, trying next", file=sys.stderr)
                    break
                raise AIError(f"Gemini error {e.code}: {detail[:200]}")
            except (TimeoutError, urllib.error.URLError) as e:
                print(f"Gemini {model} no answer ({type(e).__name__}), trying next", file=sys.stderr)
                break
    raise AIError(last)


def ask_ai(content, max_tokens=8000):
    if PROVIDER == "gemini":
        return ask_gemini(content)
    return ask_claude(content, max_tokens)


def ask_claude(content, max_tokens=8000):
    resp = client.beta.messages.create(
        model=MODEL,
        max_tokens=max_tokens,
        system=SYSTEM,
        output_config={"effort": "low"},
        betas=["server-side-fallback-2026-07-01"],
        fallbacks="default",
        messages=[{"role": "user", "content": content}],
    )
    if resp.stop_reason == "refusal":
        raise RuntimeError("The AI declined this request.")
    return "".join(b.text for b in resp.content if b.type == "text")


def image_block(data_url):
    m = re.match(r"data:(image/[a-z+]+);base64,(.*)", data_url or "", re.S)
    if not m:
        raise ValueError("bad image")
    media, data = m.group(1), m.group(2)
    if len(data) * 3 / 4 > 4.5 * 1024 * 1024:
        raise ValueError("image too large, please use a smaller photo")
    base64.b64decode(data[:100] + "==")  # sanity
    return {"type": "image", "source": {"type": "base64", "media_type": media, "data": data}}


LANGS = {"zh": "Simplified Chinese", "ms": "Malay (Bahasa Melayu)", "ta": "Tamil"}


def in_lang(prompt, body, json_reply=True):
    """Ask for the user's app language. JSON keys, enum values and brand/model names stay as they are."""
    lang = LANGS.get(body.get("lang"))
    if not lang:
        return prompt
    if json_reply:
        return prompt + (f"\nLANGUAGE: the user reads {lang}. Write every free-text value (summary, name, sub, timing, fix, hazard, note) in {lang}. "
                         f'"name" too: describe the thing in {lang} (e.g. "Desk lamp" and "TV" must be written in {lang}); only the brand '
                         'and model words themselves stay as printed. Keep JSON keys, the "brand" and "model" fields, and the fixed '
                         'values of "cat", "cond" and "conf" in English.')
    return prompt + f"\nWrite the whole reply in {lang}, in plain everyday words. Keep brand and model names as they are. Prices are in SGD."


def handle_ai(kind, body):
    if kind == "scan":
        out = parse_json(ask_ai([image_block(body["image"]),
                                     {"type": "text", "text": in_lang(SCAN_PROMPT.format(room=body.get("room", "unknown")), body)}]))
        items = [clamp_item(i) for i in (out.get("items") or [])[:12] if isinstance(i, dict)]
        return {"summary": str(out.get("summary", ""))[:300], "items": items}
    if kind == "reprice":
        content = []
        if body.get("crop"):
            content.append(image_block(body["crop"]))
        content.append({"type": "text", "text": in_lang(REPRICE_PROMPT.format(**{k: str(body.get(k, ""))[:200] for k in
                                                                        ("brand", "model", "details", "name", "cond")}), body)})
        return clamp_item(parse_json(ask_ai(content, 2000)))
    if kind == "label":
        out = parse_json(ask_ai([image_block(body["image"]), {"type": "text", "text": LABEL_PROMPT}], 1000))
        return {k: str(out.get(k, ""))[:120] for k in ("brand", "model", "details")}
    if kind in TEXT_PROMPTS:
        text = ask_ai(in_lang(TEXT_PROMPTS[kind].format(ctx=str(body.get("ctx", ""))[:2000]), body, False), 1500)
        return {"text": text.replace("**", "").replace("#", "").strip()}
    raise ValueError("unknown request")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(ROOT), **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _json(self, code, obj):
        data = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path == "/api/status":
            return self._json(200, {"ai": AI_READY, "model": MODEL})
        if self.path == "/api/config":
            return self._json(200, {"supabase": SUPABASE if SUPABASE["url"] and SUPABASE["anonKey"] else None})
        return super().do_GET()

    def do_POST(self):
        if not self.path.startswith("/api/ai/"):
            return self._json(404, {"error": "not found"})
        if not AI_READY:
            return self._json(503, {"error": "AI not connected", "demo": True})
        try:
            n = int(self.headers.get("Content-Length", 0))
            if n > 8 * 1024 * 1024:
                return self._json(413, {"error": "Photo too large"})
            body = json.loads(self.rfile.read(n) or b"{}")
            return self._json(200, handle_ai(self.path.rsplit("/", 1)[-1], body))
        except Exception as e:
            print("AI error:", repr(e)[:300], file=sys.stderr)
            return self._json(500, {"error": str(e)[:200]})

    def log_message(self, fmt, *args):
        if "/api/" in str(args[0] if args else ""):
            super().log_message(fmt, *args)


def check_ai():
    global AI_READY
    if not AI_READY:
        return "demo mode (add GEMINI_API_KEY to .env for free AI)"
    if PROVIDER == "gemini":
        try:
            ask_gemini("Reply with the word OK.")
            return f"connected to Gemini ({GEMINI_MODEL}, free tier; backups: {', '.join(GEMINI_BACKUPS)})"
        except AIError as e:
            if "rejected" in str(e):
                AI_READY = False
                return str(e) + " Running in demo mode."
            return f"Gemini key set, but the test failed: {e}"
        except Exception as e:
            return f"could not reach Gemini yet ({type(e).__name__}); will try on first request"
    try:
        client.models.retrieve(MODEL)
        return f"connected ({MODEL})"
    except anthropic.AuthenticationError:
        AI_READY = False
        return "key rejected: check ANTHROPIC_API_KEY in .env (running in demo mode)"
    except Exception as e:
        return f"could not verify yet ({type(e).__name__}); will try on first request"


if __name__ == "__main__":
    import socket
    sys.stdout.reconfigure(line_buffering=True)
    print(f"DRAWER$ running at http://localhost:{PORT}")
    if HOST == "0.0.0.0":
        try:
            s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); s.connect(("8.8.8.8", 80))
            print(f"  On your phone (same Wi-Fi): http://{s.getsockname()[0]}:{PORT}")
        except OSError:
            pass
    import threading
    print("  AI: checking in the background…")
    threading.Thread(target=lambda: print("  AI:", check_ai()), daemon=True).start()
    print("  Sync:", "Supabase" if SUPABASE["url"] and SUPABASE["anonKey"] else "this browser only (add SUPABASE_URL and SUPABASE_ANON_KEY to .env)")
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
