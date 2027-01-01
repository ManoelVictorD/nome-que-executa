// Contrato de dados (data contract) de data/fonte.json: esquema, tipos,
// faixas e frescor conferidos por maquina. Se a fonte mudar de forma,
// este contrato reprova alto em vez de a tela mostrar dado quebrado.
import { readFileSync } from "node:fs";

const caminho = process.argv[2] || "data/fonte.json";
const fonte = JSON.parse(readFileSync(caminho, "utf8"));
const erros = [];
const exige = (condicao, mensagem) => { if (!condicao) erros.push(mensagem); };

exige(typeof fonte.projeto === "string" && fonte.projeto === "nome-que-executa",
  "projeto deve ser a string nome-que-executa");
exige(typeof fonte.tipo === "string" && fonte.tipo.length > 0, "tipo ausente");
exige(typeof fonte.dor === "string" && fonte.dor.includes("CVE-2026-160584"),
  "dor deve nomear a CVE de origem");
exige(/^\d{4}-\d{2}-\d{2}$/.test(fonte.atualizado_em || ""), "atualizado_em fora do formato AAAA-MM-DD");
exige(/^\d{4}-\d{2}-\d{2}$/.test(fonte.valido_ate || ""), "valido_ate fora do formato AAAA-MM-DD");
exige(fonte.valido_ate > fonte.atualizado_em, "valido_ate deve ser posterior a atualizado_em");
const hoje = new Date().toISOString().slice(0, 10);
exige(fonte.valido_ate >= hoje, "dados vencidos em " + fonte.valido_ate + " (hoje " + hoje + ")");
exige(typeof fonte.recorte === "string" && fonte.recorte.length >= 40,
  "recorte deve declarar o que a fonte publica e o que nao publica");
exige(Number.isInteger(fonte.linha_panel) && fonte.linha_panel > 0,
  "linha_panel deve ser inteiro positivo");
const chavesEsperadas = ["atualizado_em", "dor", "linha_panel", "projeto", "recorte", "tipo", "valido_ate"];
const chaves = Object.keys(fonte).sort();
exige(JSON.stringify(chaves) === JSON.stringify(chavesEsperadas),
  "chaves fora do contrato: " + chaves.join(","));

if (erros.length) {
  console.error("contrato de dados REPROVADO em " + caminho + ":");
  for (const e of erros) console.error("- " + e);
  process.exit(1);
}
console.log("contrato de dados OK: " + caminho + " esquema, tipos, faixas e frescor conferidos, valido ate " + fonte.valido_ate);
