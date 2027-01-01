// QA visual nos tres viewports (desktop, tablet, mobile): screenshot,
// axe-core sem violacao critical/serious, overflow horizontal zero,
// estados carregando, vazio e erro exercitados, e regressao visual por
// comparacao de pixels contra a baseline versionada em
// tests/visual/visual-baselines/. Uso: node scripts/qa-visual.mjs [--update-baseline]
// Serve dist/ (rode npm run build antes) em localhost.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { closeSync, existsSync, fstatSync, mkdirSync, openSync, readFileSync, writeFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright-core";
import { PNG } from "pngjs";

const requireFrom = createRequire(join(process.cwd(), "package.json"));
const axePath = requireFrom.resolve("axe-core/axe.min.js");
const atualizar = process.argv.includes("--update-baseline");
const MAX_DIFF_RATIO = 0.02;

const VIEWPORTS = [
  { nome: "desktop", width: 1440, height: 900 },
  { nome: "tablet", width: 768, height: 1024 },
  { nome: "mobile", width: 390, height: 844 },
];

function ehArquivo(caminho) {
  let fd;
  try { fd = openSync(caminho, "r"); return fstatSync(fd).isFile(); }
  catch { return false; }
  finally { if (fd !== undefined) closeSync(fd); }
}
function acharChromium() {
  const candidatos = [process.env.CHROMIUM_EXECUTABLE, process.env.CHROME_PATH,
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"];
  return candidatos.find((p) => p && ehArquivo(p)) || null;
}

const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript",
  ".json": "application/json", ".txt": "text/plain", ".xml": "application/xml",
  ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml" };
const server = createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const rel = normalize(urlPath === "/" ? "index.html" : urlPath.slice(1));
  if (rel.startsWith("..")) { res.writeHead(403).end(); return; }
  const caminho = join(process.cwd(), "dist", rel);
  if (!ehArquivo(caminho)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { "content-type": MIME[extname(rel)] || "application/octet-stream" });
  res.end(readFileSync(caminho));
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = "http://127.0.0.1:" + server.address().port + "/";

function diffRatio(a, b) {
  const pa = PNG.sync.read(a);
  const pb = PNG.sync.read(b);
  if (pa.width !== pb.width || pa.height !== pb.height) return 1;
  let diferentes = 0;
  const total = pa.width * pa.height;
  for (let i = 0; i < pa.data.length; i += 4) {
    const d = Math.abs(pa.data[i] - pb.data[i]) + Math.abs(pa.data[i + 1] - pb.data[i + 1]) +
      Math.abs(pa.data[i + 2] - pb.data[i + 2]);
    if (d > 60) diferentes++;
  }
  return diferentes / total;
}

const executablePath = acharChromium();
if (!executablePath) {
  console.error("FALHOU: nenhum binario Chromium/Chrome encontrado. Defina CHROMIUM_EXECUTABLE.");
  server.close();
  process.exit(2);
}

mkdirSync("tests/visual/visual-baselines", { recursive: true });
const falhas = [];
let browser;
try {
  browser = await chromium.launch({ executablePath, args: ["--no-sandbox"] });
  for (const vp of VIEWPORTS) {
    const page = await browser.newPage({
      bypassCSP: true,
      viewport: { width: vp.width, height: vp.height },
      reducedMotion: "reduce",
    });
    const mensagens = [];
    page.on("console", (msg) => mensagens.push(msg.type() + ": " + msg.text()));
    page.on("pageerror", (erro) => mensagens.push("pageerror: " + String(erro)));
    await page.goto(base, { waitUntil: "networkidle", timeout: 30000 });

    // Estado vazio na abertura, com proxima acao.
    const estadoInicial = await page.locator("#resultado").getAttribute("data-estado");
    if (estadoInicial !== "vazio") falhas.push(vp.nome + ": estado inicial esperado vazio, veio " + estadoInicial);

    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) falhas.push(vp.nome + ": overflow horizontal de " + overflow + "px");

    await page.addScriptTag({ path: axePath });
    const axe = await page.evaluate(async () =>
      await window.axe.run(document, { resultTypes: ["violations"] }));
    const bloqueantes = axe.violations.filter((v) => ["critical", "serious"].includes(v.impact));
    console.log("[" + vp.nome + " " + vp.width + "x" + vp.height + "] axe: " +
      axe.violations.length + " violacoes, " + bloqueantes.length + " critical/serious");
    for (const v of axe.violations) console.log("  [" + v.impact + "] " + v.id + ": " + v.help);
    if (bloqueantes.length) falhas.push(vp.nome + ": axe critical/serious: " +
      bloqueantes.map((v) => v.id).join(", "));

    const shot = await page.screenshot({ animations: "disabled" });
    writeFileSync("tests/visual/actual-" + vp.nome + ".png", shot);
    const baselinePath = "tests/visual/visual-baselines/baseline-" + vp.nome + ".png";
    if (atualizar) {
      writeFileSync(baselinePath, shot);
      console.log("[" + vp.nome + "] baseline atualizada: " + baselinePath);
    } else if (!existsSync(baselinePath)) {
      falhas.push(vp.nome + ": baseline visual ausente em " + baselinePath +
        " (capture com --update-baseline e revise a imagem)");
    } else {
      const ratio = diffRatio(shot, readFileSync(baselinePath));
      console.log("[" + vp.nome + "] visual-regression diff: " + (ratio * 100).toFixed(3) +
        "% (teto " + MAX_DIFF_RATIO * 100 + "%)");
      if (ratio > MAX_DIFF_RATIO) falhas.push(vp.nome + ": diff visual " +
        (ratio * 100).toFixed(2) + "% acima do teto");
    }

    // Estados carregando e erro exercitados de verdade.
    await page.getByRole("button", { name: "Analisar agora" }).click();
    const carregando = await page.locator("#resultado").getAttribute("data-estado");
    if (carregando !== "carregando") falhas.push(vp.nome + ": estado carregando nao apareceu, veio " + carregando);
    await page.locator("#resultado h2", { hasText: "Nome executa comando" }).waitFor({ timeout: 10000 });
    await page.locator("#f-nome").fill("");
    await page.getByRole("button", { name: "Analisar agora" }).click();
    await page.getByText("Não foi possível analisar").waitFor({ timeout: 10000 });
    const estadoErro = await page.locator("#resultado").getAttribute("data-estado");
    if (estadoErro !== "erro") falhas.push(vp.nome + ": estado erro esperado, veio " + estadoErro);

    if (mensagens.length) falhas.push(vp.nome + ": console nao silencioso: " + mensagens.join(" | "));
    await page.close();
  }
} catch (erro) {
  falhas.push("qa-visual: " + String(erro));
} finally {
  if (browser) await browser.close();
  server.close();
}

if (falhas.length) {
  console.error("qa-visual REPROVADO:");
  for (const f of falhas) console.error("- " + f);
  process.exit(1);
}
console.log("qa-visual OK: desktop, tablet e mobile com screenshot, axe, estados e regressao visual.");
