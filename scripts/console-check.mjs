// Console silencioso: abre a demo construida no Chromium headless
// (playwright-core, sem baixar navegador) e captura todas as mensagens
// de console, excecoes, requisicoes falhadas e qualquer requisicao para
// fora de localhost, durante o carregamento e o fluxo de analise.
// Uso: node scripts/console-check.mjs <url>
import { chromium } from "playwright-core";
import { closeSync, fstatSync, openSync } from "node:fs";

const url = process.argv[2];
if (!url) {
  console.error("Uso: node scripts/console-check.mjs <url>");
  process.exit(2);
}

function ehArquivo(caminho) {
  let fd;
  try { fd = openSync(caminho, "r"); return fstatSync(fd).isFile(); }
  catch { return false; }
  finally { if (fd !== undefined) closeSync(fd); }
}

function acharChromium() {
  const candidatos = [
    process.env.CHROMIUM_EXECUTABLE,
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];
  return candidatos.find((p) => p && ehArquivo(p)) || null;
}

const executablePath = acharChromium();
if (!executablePath) {
  console.error("FALHOU: nenhum binario Chromium/Chrome encontrado. Defina CHROMIUM_EXECUTABLE.");
  process.exit(2);
}

const achados = [];
let browser;
try {
  browser = await chromium.launch({ executablePath, args: ["--no-sandbox"] });
  const page = await browser.newPage();
  page.on("console", (msg) => achados.push("console " + msg.type() + ": " + msg.text()));
  page.on("pageerror", (erro) => achados.push("pageerror: " + String(erro)));
  page.on("requestfailed", (req) => achados.push("requestfailed: " + req.url()));
  page.on("request", (req) => {
    const u = new URL(req.url());
    if (u.protocol.startsWith("http") && u.hostname !== "127.0.0.1" && u.hostname !== "localhost") {
      achados.push("rede externa: " + req.url());
    }
  });
  await page.goto(url, { waitUntil: "load", timeout: 30000 });
  await page.getByRole("heading", { name: "Nome que executa" }).waitFor();
  // Fluxo completo: nome perigoso padrao, analisar, veredito de risco.
  await page.getByRole("button", { name: "Analisar agora" }).click();
  await page.locator("#resultado h2", { hasText: "Nome executa comando" }).waitFor({ timeout: 10000 });
  // Estado de erro: nome vazio, recuperacao com foco no campo.
  await page.locator("#f-nome").fill("");
  await page.getByRole("button", { name: "Analisar agora" }).click();
  await page.getByText("Não foi possível analisar").waitFor({ timeout: 10000 });
  await page.waitForTimeout(500);
} catch (erro) {
  achados.push("fluxo: " + String(erro));
} finally {
  if (browser) await browser.close();
}

if (achados.length) {
  console.error("console-check REPROVADO com " + achados.length + " achado(s):");
  for (const a of achados) console.error("- " + a);
  process.exit(1);
}
console.log("console-check OK: console silencioso (0 mensagens), sem pageerror e sem rede externa.");
