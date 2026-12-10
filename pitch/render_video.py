"""Render pitch/index.html to a 1080p video, frame by frame, with the app clips from pitch/clips/.

Usage:  py pitch/render_video.py [frames_dir] [--fps 30] [--seconds 180]
Needs Playwright (+ its ffmpeg: `py -m playwright install ffmpeg`) and Chrome.
Writes pitch/DRAWERS-pitch.webm (VP9, silent) and pitch/DRAWERS-pitch.srt (captions).
"""
import functools, json, os, re, subprocess, sys, tempfile, threading, time
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
CLIPS = HERE / "clips"
FFMPEG = Path(os.environ["LOCALAPPDATA"]) / "ms-playwright" / "ffmpeg-1013" / "ffmpeg-win64.exe"
SLOTS = {"a": (45, 60), "c": (60, 72), "b": (72, 87), "d": (87, 105), "fg": (105, 118), "h": (118, 125), "e": (125, 145)}

argv = sys.argv[1:]
opt = {argv[i]: argv[i + 1] for i in range(len(argv) - 1) if argv[i].startswith("--")}
args = [a for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or not argv[i - 1].startswith("--"))]
FPS = int(opt.get("--fps", 30))
SECONDS = float(opt.get("--seconds", 180))
FRAMES = Path(args[0]) if args else Path(tempfile.gettempdir()) / "drawers_frames"


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve(directory, port):
    srv = ThreadingHTTPServer(("127.0.0.1", port), functools.partial(Quiet, directory=str(directory)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def extract_frames():
    starts = json.loads((CLIPS / "start_at.json").read_text())
    manifest = {}
    for k, (a, e) in SLOTS.items():
        clip = CLIPS / f"{k}.webm"
        if not clip.exists():
            continue
        out = FRAMES / k
        out.mkdir(parents=True, exist_ok=True)
        for f in out.glob("*.png"):
            f.unlink()
        info = subprocess.run([str(FFMPEG), "-hide_banner", "-i", str(clip)], capture_output=True, text=True).stderr
        fps = float(re.search(r"(\d+(?:\.\d+)?) fps", info).group(1))
        subprocess.run([str(FFMPEG), "-hide_banner", "-loglevel", "error", "-i", str(clip), "-ss", str(starts.get(k, 0)),
                        "-t", str(e - a + 0.6), "-start_number", "1", str(out / "%05d.png")], check=True)
        manifest[k] = {"fps": fps, "n": len(list(out.glob("*.png")))}
        print(f"frames {k}: {manifest[k]}", flush=True)
    return manifest


def srt(cues, path):
    ts = lambda s: f"{int(s // 3600):02}:{int(s % 3600 // 60):02}:{int(s % 60):02},{int(round(s % 1 * 1000)):03}"
    path.write_text("\n".join(f"{i}\n{ts(a)} --> {ts(b)}\n{text}\n" for i, (a, b, text) in enumerate(cues, 1)), encoding="utf-8")


def main():
    manifest = extract_frames()
    page_srv, frame_srv = serve(HERE, 8012), serve(FRAMES, 8013)
    out = HERE / "DRAWERS-pitch.webm"
    enc = subprocess.Popen([str(FFMPEG), "-hide_banner", "-loglevel", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "pipe:0",
                            "-c:v", "libvpx-vp9", "-pix_fmt", "yuv420p", "-crf", "30", "-b:v", "0", "-row-mt", "1", "-cpu-used", "4", "-deadline", "good", str(out)],
                           stdin=subprocess.PIPE)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.goto("http://127.0.0.1:8012/index.html?render=http://127.0.0.1:8013/")
        page.wait_for_function("() => window.renderAt && document.fonts.status === 'loaded'", timeout=30000)
        page.wait_for_timeout(800)
        srt(page.evaluate("() => window.__cues"), HERE / "DRAWERS-pitch.srt")
        total, t0 = int(SECONDS * FPS), time.time()
        for n in range(total):
            page.evaluate("([t, m]) => window.renderAt(t, m)", [n / FPS, manifest])
            enc.stdin.write(page.screenshot(type="jpeg", quality=92))
            if n % (FPS * 10) == 0:
                el = time.time() - t0
                print(f"{n / FPS:5.0f}s of {SECONDS:.0f}s rendered ({el:.0f}s elapsed, ~{el / max(n, 1) * (total - n) / 60:.1f} min left)", flush=True)
        browser.close()
    enc.stdin.close()
    enc.wait()
    page_srv.shutdown(); frame_srv.shutdown()
    print(f"done: {out} ({out.stat().st_size / 1e6:.1f} MB)", flush=True)


if __name__ == "__main__":
    main()
