// Renders the stationery models to transparent WebP sprites in public/images/objects/.
// Usage: npm run objects [name ...]      (needs `playwright` and its Chromium available)
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const root = path.resolve(import.meta.dirname, "../..");
const out = path.join(root, "public/images/objects");

// name: [model, rotation (hero pose), extra options]
const poses = {
  "ring-back": { make: "ring", rot: [0.22, -0.72, 0], half: "back", trim: false },
  "ring-front": { make: "ring", rot: [0.22, -0.72, 0], half: "front", trim: false },
  notebook: { make: "notebook", args: ["#ed1c24"], rot: [-0.5, 0.55, 0.22] },
  "notebook-blue": { make: "notebook", args: ["#2f6bff"], rot: [-0.55, -0.5, -0.2] },
  "notebook-purple": { make: "notebook", args: ["#8a5cf6"], rot: [-0.5, 0.55, 0.22] },
  pencil: { make: "pencil", rot: [0.35, 0.3, -0.62] },
  pen: { make: "pen", rot: [0.4, 0.5, 0.55] },
  marker: { make: "marker", rot: [-0.45, 0.6, 0.5] },
  clip: { make: "clip", rot: [-0.4, 0.55, 0.5] },
  "clip-red": { make: "clip", args: ["#ed1c24"], rot: [-0.3, -0.6, -0.6] },
  binder: { make: "binder", rot: [0.32, -0.62, 0.06] },
  plane: { make: "plane", rot: [-0.95, 0.5, -0.75] },
  sticky: { make: "sticky", rot: [-0.6, 0.35, 0.3] },
  ruler: { make: "ruler", rot: [-0.35, 0.55, 0.45] },
  scissors: { make: "scissors", rot: [-0.45, 0.45, -0.6] },
  calculator: { make: "calculator", rot: [-0.6, -0.45, -0.24] },
  eraser: { make: "eraser", rot: [-0.6, 0.55, 0.5] },
  pushpin: { make: "pushpin", rot: [0.45, 0, -0.45] },
  stapler: { make: "stapler", rot: [0.38, -0.55, 0.06] },
  chair: { make: "chair", rot: [0.22, -0.62, 0] },
  lamp: { make: "lamp", rot: [0.12, 0.4, 0] },
  palette: { make: "palette", rot: [-0.55, 0.3, 0.12] },
  brush: { make: "brush", rot: [0.3, 0.3, -0.55] },
  gift: { make: "gift", rot: [0.42, -0.62, 0] },
  sharpener: { make: "sharpener", rot: [-0.45, 0.55, 0.15] },
  "sphere-blue": { make: "sphere", args: ["#8fc0ff"] },
  "sphere-yellow": { make: "sphere", args: ["#ffc72e"] },
  // straight-on views for the "organised desk" layout
  "flat-notebook": { make: "notebook", args: ["#ed1c24"] },
  "flat-pencil": { make: "pencil", rot: [0, 0.5236, 0] },
  "flat-pen": { make: "pen" },
  "flat-marker": { make: "marker" },
  "flat-marker-pink": { make: "marker", args: ["#ff6f91"] },
  "flat-clip": { make: "clip" },
  "flat-sticky": { make: "sticky" },
  "flat-ruler": { make: "ruler" },
  "flat-scissors": { make: "scissors", args: ["#2f6bff"] },
  "flat-calculator": { make: "calculator" },
  "flat-eraser": { make: "eraser" },
};

const types = { ".js": "text/javascript", ".html": "text/html" };
const server = createServer(async (req, res) => {
  try {
    const f = path.join(root, decodeURIComponent(req.url.split("?")[0]));
    res.writeHead(200, { "content-type": types[path.extname(f)] ?? "application/octet-stream" }).end(await readFile(f));
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const port = server.address().port;

const only = process.argv.slice(2);
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error(e.message));
page.on("console", (m) => m.type() === "error" && console.error(m.text()));
await page.goto(`http://localhost:${port}/tools/objects/index.html`);
await page.waitForFunction("window.ready");
const manifest = path.join(root, "src/data/object-sizes.json");
const sizes = JSON.parse(await readFile(manifest, "utf8").catch(() => "{}"));
for (const [name, { trim = true, ...pose }] of Object.entries(poses)) {
  if (only.length && !only.includes(name)) continue;
  const url = await page.evaluate((p) => window.renderObject(p), pose);
  let img = sharp(Buffer.from(url.split(",")[1], "base64"));
  if (trim) img = sharp(await img.trim({ threshold: 2 }).toBuffer());
  // The ring halves stay unresized: resampling draws a visible line where the two halves meet.
  if (trim) img = img.resize(800, 800, { fit: "inside", withoutEnlargement: true });
  const { data, info } = await img.webp({ quality: 86, alphaQuality: 90 }).toBuffer({ resolveWithObject: true });
  await writeFile(path.join(out, `${name}.webp`), data);
  sizes[name] = [info.width, info.height];
  console.log(name, info.width, info.height, `${Math.round(info.size / 1024)} KB`);
}
await writeFile(manifest, JSON.stringify(sizes, null, 2) + "\n");
await browser.close();
server.close();
