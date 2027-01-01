// Mutacao real do nucleo: cada mutant e uma alteracao semantica em
// src/core.js; a suite inteira roda contra o mutant em diretorio
// temporario. Mutant que a suite nao mata e buraco de teste nomeado.
// thresholds.break e o piso: abaixo dele o comando reprova.
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const thresholds = { break: 80 };

const original = readFileSync("src/core.js", "utf8");
const mutants = [
  ["risco invertido", "const risco=achados.length>0", "const risco=achados.length===0"],
  ["espaco ignorado", 'const espaco=nome.includes(" ")', "const espaco=false"],
  ["maiuscula ignorada", "nome!==nome.toLowerCase()", "false"],
  ["limite de tamanho removido", ".slice(0,200)", ""],
  ["sugestao sem minuscula", 'String(nome||"").toLowerCase()', 'String(nome||"")'],
  ["sugestao mantem perigoso", "[^a-z0-9_-]+", "[^a-z0-9_;-]+"],
  ["vazio sem nome padrao", '||"servidor-sem-nome"', '||""'],
  ["titulo de risco trocado", '"Nome executa comando"', '"Nome seguro"'],
  ["sugestao longa demais", ".slice(0,64)", ".slice(0,640)"],
  ["achados duplicados", "&&!achados.includes(ch)", ""],
];

let mortos = 0;
const sobreviventes = [];
for (const [nome, de, para] of mutants) {
  if (!original.includes(de)) {
    console.error("mutant nao aplicavel (trecho sumiu do nucleo): " + nome);
    process.exit(1);
  }
  const dir = mkdtempSync(join(tmpdir(), "nome-mutant-"));
  try {
    cpSync("src", join(dir, "src"), { recursive: true });
    cpSync("tests", join(dir, "tests"), { recursive: true });
    writeFileSync(join(dir, "src/core.js"), original.replace(de, para));
    let matou = false;
    try {
      execFileSync(process.execPath, ["--test", "tests/core.test.mjs", "tests/antecipatorios.test.mjs", "tests/electron-permissoes.test.mjs"], { cwd: dir, stdio: "pipe" });
    } catch {
      matou = true;
    }
    if (matou) mortos++;
    else sobreviventes.push(nome);
    console.log((matou ? "morto  " : "VIVO   ") + nome);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
const score = Math.round((mortos / mutants.length) * 100);
console.log("mutation score " + score + "% (" + mortos + "/" + mutants.length +
  " mutants mortos, thresholds.break=" + thresholds.break + ")");
if (score < thresholds.break) {
  console.error("mutacao abaixo do piso. Sobreviventes: " + sobreviventes.join(", "));
  process.exit(1);
}
