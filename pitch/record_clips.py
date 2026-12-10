"""Record the DRAWER$ demo clips for the pitch video with Playwright in your installed Chrome.

Usage (from the project folder, with `py server.py` running on :8000 and a
local-mode copy on :8001 for the market clip):
    py pitch/record_clips.py            # all clips
    py pitch/record_clips.py b d        # only some
Clips are saved to pitch/clips/<slot>.webm. Load them in pitch/index.html.
"""
import json, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

APP = "http://localhost:8000"          # normal server (live AI, Supabase guest mode)
LOCAL = "http://localhost:8001"        # SUPABASE_URL= ... PORT=8001 py server.py (local accounts, no sign-in)
OUT = Path(__file__).parent / "clips"
ROOM_PHOTO = Path(__file__).parent / "room.jpg"
PHONE = dict(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
VIDEO = {"width": 390, "height": 844}
MARKS = {}  # slot -> seconds into the video where the clip really starts

# A visible finger-tap ripple, so viewers can follow what is pressed.
TAP_JS = """
(() => { if (window.__tapReady) return; window.__tapReady = true;
  const st = document.createElement('style');
  st.textContent = `.__tap{position:fixed;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(123,92,255,.35);border:3px solid rgba(123,92,255,.9);pointer-events:none;z-index:99999;animation:__t .6s ease-out forwards}
  @keyframes __t{from{transform:scale(.4);opacity:1}to{transform:scale(1.4);opacity:0}}`;
  document.documentElement.appendChild(st);
  window.__showTap = (x, y) => { const d = document.createElement('div'); d.className = '__tap'; d.style.left = x + 'px'; d.style.top = y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 700); };
})();
"""


def pause(s):
    time.sleep(s)


def tap(page, sel, wait=0.9):
    el = page.locator(sel).first
    el.scroll_into_view_if_needed()
    box = el.bounding_box()
    page.evaluate(TAP_JS)
    page.evaluate("([x,y]) => window.__showTap(x,y)", [box["x"] + box["width"] / 2, box["y"] + box["height"] / 2])
    pause(0.25)
    el.click()
    pause(wait)


def scroll_to(page, sel, block="start", wait=1.2):
    page.evaluate("([s,b]) => document.querySelector(s)?.scrollIntoView({behavior:'smooth', block:b})", [sel, block])
    pause(wait)


def scroll_by(page, dy, wait=1.0):
    page.evaluate("dy => document.querySelector('#view').scrollBy({top: dy, behavior: 'smooth'})", dy)
    pause(wait)


def type_slow(page, sel, text):
    tap(page, sel, 0.3)
    page.locator(sel).first.fill("")
    page.locator(sel).first.type(text, delay=55)


def seeded_state(browser, base, setup_js):
    """Prepare app state in a throwaway context; return its storage so a recorded context starts there."""
    ctx = browser.new_context(**PHONE)
    page = ctx.new_page()
    page.goto(base + "/")
    page.wait_for_timeout(2500)
    page.evaluate(setup_js)
    page.wait_for_timeout(1500)
    state = page.evaluate("() => ({ls: {...localStorage}, ss: {...sessionStorage}})")
    ctx.close()
    return state


def recording_context(browser, state=None):
    ctx = browser.new_context(**PHONE, record_video_dir=str(OUT / "_raw"), record_video_size=VIDEO)
    if state:
        ctx.add_init_script("""(state => { if (sessionStorage.getItem('__seeded')) return;
            for (const [k, v] of Object.entries(state.ls)) localStorage.setItem(k, v);
            for (const [k, v] of Object.entries(state.ss)) sessionStorage.setItem(k, v);
            sessionStorage.setItem('__seeded', '1'); })(""" + json.dumps(state) + ")")
    return ctx


def finish(ctx, page, slot, t0):
    MARKS[slot] = round(t0, 1)
    pause(1.2)
    video = page.video
    ctx.close()
    dest = OUT / f"{slot}.webm"
    video.save_as(dest)
    video.delete()
    print(f"saved {dest.name}  (start at {MARKS[slot]} s)", flush=True)


def ready(page, start):
    page.wait_for_selector("#tabbar button, .slides, main h1", timeout=20000)
    page.evaluate(TAP_JS)
    pause(0.8)
    return time.time() - start


EXAMPLE = "() => { A.tryExample(); }"


# ---------------- clips ----------------
def clip_a(browser):
    ctx = recording_context(browser); start = time.time(); page = ctx.new_page()
    page.goto(APP + "/"); t0 = ready(page, start); pause(1.2)
    for i in (1, 2):
        page.evaluate("i => { const s = document.querySelector('.slides'); s.scrollTo({left: s.clientWidth * i, behavior: 'smooth'}); }", i)
        pause(1.8)
    tap(page, "[data-act=tryExample]", 1.0)
    page.wait_for_selector("#toast:has-text('Example home loaded')", timeout=8000)
    pause(2.5); scroll_by(page, 260, 2.0)
    finish(ctx, page, "a", t0)


def clip_b(browser, state):
    ctx = recording_context(browser, state); start = time.time(); page = ctx.new_page()
    page.goto(APP + "/#/home"); t0 = ready(page, start); pause(2.0)
    scroll_to(page, ".warn", "center", 2.2)
    scroll_by(page, 220, 2.2)
    scroll_to(page, ".tip", "center", 2.2)
    scroll_to(page, ".chart", "center", 1.0)
    box = page.locator(".chart svg").first.bounding_box()
    y = box["y"] + box["height"] * 0.55
    page.mouse.move(box["x"] + 10, y)
    page.mouse.down()
    for i in range(30):
        page.mouse.move(box["x"] + 10 + (box["width"] - 20) * i / 29, y); pause(0.06)
    page.mouse.up(); pause(1.0)
    scroll_to(page, ".roomchip", "center", 1.0)
    tap(page, ".roomchip:nth-child(2)", 1.4)
    tap(page, ".roomchip:nth-child(1)", 1.2)
    finish(ctx, page, "b", t0)


def clip_d(browser, state):
    ctx = recording_context(browser, state); start = time.time(); page = ctx.new_page()
    page.goto(APP + "/#/home"); ready(page, start)
    mac = page.evaluate("() => Me.data().items.find(i => /MacBook/.test(i.name)).id")
    page.goto(APP + f"/#/item/{mac}"); page.wait_for_selector("[data-act=edit]"); t0 = time.time() - start; pause(1.5)
    tap(page, "[data-act=edit]", 1.0)
    type_slow(page, "#em", "MacBook Air 13\" 2017, 8GB/128GB"); pause(0.8)
    tap(page, "[data-act=cancelEdit]", 0.8)
    tap(page, "[data-act=speak]", 1.8)
    scroll_to(page, "[data-act=choose]", "center", 2.2)
    scroll_to(page, "[data-k=listing]", "center", 0.6)
    tap(page, "[data-k=listing]", 0.5)
    page.wait_for_selector("#adtext", timeout=60000); pause(0.6)
    scroll_to(page, "#adtext", "center", 3.0)
    page.evaluate("() => [...document.querySelectorAll('.tip')].find(e => /Bundle/.test(e.textContent))?.scrollIntoView({behavior:'smooth', block:'center'})"); pause(2.4)
    page.evaluate("() => [...document.querySelectorAll('h3,h2')].find(e => /Where to take it/.test(e.textContent))?.scrollIntoView({behavior:'smooth', block:'start'})"); pause(2.8)
    finish(ctx, page, "d", t0)


def clip_e(browser, state):
    ctx = recording_context(browser, state); start = time.time(); page = ctx.new_page()
    page.goto(APP + "/#/buysmart"); page.wait_for_selector("#bn"); t0 = time.time() - start; page.evaluate(TAP_JS); pause(1.2)
    type_slow(page, "#bn", "Nintendo Switch OLED"); pause(0.4)
    type_slow(page, "#bp", "449"); pause(0.4)
    page.select_option("#bc", "console"); pause(0.8)
    tap(page, "[data-act=buyCheck]", 0.5)
    page.wait_for_selector(".pill:has-text('Buy-Smart')", timeout=60000); pause(0.5)
    page.evaluate("() => document.querySelector('.pill').closest('.card').scrollIntoView({behavior:'smooth', block:'center'})"); pause(4.0)
    scroll_by(page, 160, 3.5); scroll_by(page, -160, 4.0)
    finish(ctx, page, "e", t0)


def clip_h(browser, state):
    # Same home screen, switched through the 4 languages (the same change the Settings language menu makes).
    ctx = recording_context(browser, state); start = time.time(); page = ctx.new_page()
    page.goto(APP + "/#/home"); t0 = ready(page, start); pause(1.3)
    for lang in ("zh", "ms", "ta", "en"):
        page.evaluate("l => A.lang({ value: l })", lang); pause(1.5)
    finish(ctx, page, "h", t0)


def clip_c(browser, state):
    if not ROOM_PHOTO.exists():
        print("skip c: save the room photo as pitch/room.jpg first", flush=True); return
    ctx = recording_context(browser, state); start = time.time(); page = ctx.new_page()
    page.goto(APP + "/#/scan"); page.wait_for_selector("[data-act=pickScan]"); t0 = time.time() - start; page.evaluate(TAP_JS); pause(1.2)
    tap(page, "[data-act=scanRoom][data-v='Living room']", 0.8)
    with page.expect_file_chooser() as fc:
        tap(page, "[data-act=pickScan]", 0.1)
    fc.value.set_files(str(ROOM_PHOTO))
    page.wait_for_selector("[data-act=newScan]", timeout=150000); pause(2.5)
    scroll_by(page, 420, 2.5); scroll_by(page, 420, 2.5)
    finish(ctx, page, "c", t0)


def clip_fg(browser):
    # Local mode on :8001: two tabs in one browser share the market; each tab is its own account.
    ctx = recording_context(browser); start = time.time()
    seller = ctx.new_page(); seller.goto(LOCAL + "/"); seller.wait_for_timeout(2500)
    seller.evaluate("() => { Users.update({ name: 'Jovis' }); A.tryExample(); }"); seller.wait_for_timeout(1200)
    buyer = ctx.new_page(); buyer.goto(LOCAL + "/"); buyer.wait_for_timeout(2500)
    buyer.evaluate("() => { Users.create('Mei Ling'); Me.patch(d => d.onboarded = true); }")
    seller.bring_to_front()
    mac = seller.evaluate("() => Me.data().items.find(i => /MacBook/.test(i.name)).id")
    seller.goto(LOCAL + f"/#/post/{mac}"); seller.wait_for_selector("[data-act=postIt]"); t0 = time.time() - start; seller.evaluate(TAP_JS); pause(0.8)
    scroll_to(seller, "[data-act=postIt]", "center", 0.5)
    tap(seller, "[data-act=postIt]", 1.1)
    lid = seller.evaluate("() => location.hash.split('/')[2]")
    # The buyer makes an offer from the other tab (off camera); it arrives live on the seller's screen.
    buyer.goto(LOCAL + f"/#/listing/{lid}"); buyer.wait_for_selector("#op")
    buyer.fill("#op", "300"); buyer.fill("#om", "Hi! Can meet at Tampines MRT this weekend?")
    buyer.click("[data-act=offer]")
    seller.bring_to_front(); pause(0.6)
    scroll_to(seller, "[data-act=accept]", "center", 1.0)
    tap(seller, "[data-act=accept]", 0.6)
    tap(seller, "[data-act=confirmAccept]", 1.0)
    tap(seller, "[data-act=sold]", 2.2)
    seller.evaluate("() => { location.hash = '#/impact'; }"); seller.wait_for_selector("main h1"); seller.evaluate(TAP_JS); pause(1.6)
    scroll_by(seller, 420, 1.4); scroll_by(seller, 420, 1.6)
    MARKS["fg"] = round(t0, 1)
    vid = seller.video
    ctx.close()
    vid.save_as(OUT / "fg.webm")
    for p in (OUT / "_raw").glob("*.webm"):
        p.unlink(missing_ok=True)
    print(f"saved fg.webm  (start at {MARKS['fg']} s)", flush=True)


def main():
    want = sys.argv[1:] or ["a", "b", "d", "e", "h", "fg", "c"]
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        state = seeded_state(browser, APP, EXAMPLE) if set(want) & {"b", "c", "d", "e", "h"} else None
        for slot in want:
            try:
                fn = globals()[f"clip_{slot}"]
                fn(browser) if slot in ("a", "fg") else fn(browser, state)
            except Exception as e:
                print(f"clip {slot} failed: {type(e).__name__}: {str(e)[:300]}", flush=True)
        browser.close()
    marks = OUT / "start_at.json"
    old = json.loads(marks.read_text()) if marks.exists() else {}
    old.update(MARKS)
    marks.write_text(json.dumps(old, indent=1))
    print("start-at seconds:", old)


if __name__ == "__main__":
    main()
