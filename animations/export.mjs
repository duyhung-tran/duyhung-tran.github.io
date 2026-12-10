// Renders an animation page (animations/<name>.html) frame by frame in headless Chrome and
// encodes it with a transparent background, for the site's videos:
//   node animations/export.mjs geofence        → public/rules/geofence.webm + .mov
//   node animations/export.mjs organizations   → public/organizations/organizations.webm + .mov
//   node animations/export.mjs cardio          → public/cardio/cardio.webm + .mov
//   node animations/export.mjs cardio-dark     → public/cardio/cardio-dark.webm + .mov (dark-mode colours)
//   (optional width after the name; default 1600)
// Needs Google Chrome and ffmpeg (with libvpx-vp9 and hevc_videotoolbox, i.e. on a Mac).
//   .webm  VP9 with alpha, for Chrome, Firefox and Edge
//   .mov   HEVC with alpha, for Safari (it only keeps transparency in HEVC)
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// output name → [page in animations/, public/ folder, extra page options]
const PAGES = {
  geofence: ["geofence", "rules", ""],
  organizations: ["organizations", "organizations", ""],
  cardio: ["cardio", "cardio", ""],
  "cardio-dark": ["cardio", "cardio", "&theme=dark"],
};
const NAME = process.argv[2];
if (!(NAME in PAGES)) throw new Error(`usage: node animations/export.mjs <${Object.keys(PAGES).join("|")}> [width]`);
const [PAGE, DIR, OPTIONS] = PAGES[NAME];
const OUT = join(here, "..", "public", DIR);
const WIDTH = Number(process.argv[3] || 1600);
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9334;
// FRAMES_DIR=… keeps the transparent PNG frames there
const keepFrames = !!process.env.FRAMES_DIR;
const frames = process.env.FRAMES_DIR || mkdtempSync(join(process.env.TMPDIR || tmpdir(), `${NAME}-frames-`));
const profile = mkdtempSync(join(process.env.TMPDIR || tmpdir(), `${NAME}-chrome-`));

const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  "--window-size=1920,1382", "--force-device-scale-factor=1", "--hide-scrollbars",
  // The canvas draws PNGs from animations/<name>/; without this, file:// images taint it
  "--allow-file-access-from-files",
  "--no-first-run", "--no-default-browser-check", "about:blank",
], { stdio: "ignore" });

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function json(path, method = "GET") {
  for (let i = 0; i < 50; i++) {
    try { return await (await fetch(`http://127.0.0.1:${PORT}${path}`, { method })).json(); }
    catch { await sleep(200); }
  }
  throw new Error("Chrome did not start");
}

function ffmpeg(args) {
  return new Promise((res, rej) => {
    const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });
    ff.on("exit", c => c === 0 ? res() : rej(new Error(`ffmpeg exited ${c}`)));
  });
}

try {
  // The page draws each frame at the output width itself: resizing transparent frames
  // afterwards would blend the cards' white edges with invisible black and grey them
  const url = pathToFileURL(join(here, `${PAGE}.html`)).href + `?render&width=${WIDTH}${OPTIONS}`;
  const target = await json(`/json/new?${encodeURIComponent(url)}`, "PUT");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); pending.delete(m.id); };
  const evaluate = expression => new Promise((res, rej) => {
    const n = ++id;
    pending.set(n, m => m.result?.exceptionDetails ? rej(new Error(JSON.stringify(m.result.exceptionDetails)))
      : m.error ? rej(new Error(m.error.message)) : res(m.result.result.value));
    ws.send(JSON.stringify({ id: n, method: "Runtime.evaluate", params: { expression, returnByValue: true, awaitPromise: true } }));
  });

  for (let i = 0; !(await evaluate("!!(window.anim && window.anim.ready)")); i++) {
    if (i > 100) throw new Error("page never became ready");
    await sleep(100);
  }
  const { FPS, FRAMES, OUT_H: HEIGHT } = await evaluate("({ FPS: window.anim.FPS, FRAMES: window.anim.FRAMES, OUT_H: window.anim.OUT_H })");
  for (let f = 0; f < FRAMES; f++) {
    const data = await evaluate(`window.capture(${f / FPS})`);
    writeFileSync(join(frames, `${String(f).padStart(5, "0")}.png`), Buffer.from(data.split(",")[1], "base64"));
    if (f % FPS === 0) process.stdout.write(`\rframe ${f}/${FRAMES}`);
  }
  process.stdout.write(`\rframe ${FRAMES}/${FRAMES}\n`);
  ws.close();

  const input = ["-framerate", String(FPS), "-i", join(frames, "%05d.png")];
  await ffmpeg([
    ...input, "-vf", "format=yuva420p",
    "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "40", "-row-mt", "1",
    "-auto-alt-ref", "0",   // required for VP9 alpha
    join(OUT, `${NAME}.webm`),
  ]);
  await ffmpeg([
    // HEVC alpha is read back as premultiplied: straight colour here would turn the cards'
    // faint black shadows white in Safari
    ...input, "-vf", "format=rgba,premultiply=inplace=1,format=bgra",
    "-c:v", "hevc_videotoolbox", "-alpha_quality", "0.9", "-q:v", "45", "-allow_sw", "1",
    "-tag:v", "hvc1", "-movflags", "+faststart",
    join(OUT, `${NAME}.mov`),
  ]);
  console.log(`wrote public/${DIR}/${NAME}.webm and .mov (${WIDTH}×${HEIGHT}, ${FRAMES / FPS}s)`);
} finally {
  chrome.kill();
  await sleep(300);
  if (!keepFrames) rmSync(frames, { recursive: true, force: true });
  rmSync(profile, { recursive: true, force: true });
}
