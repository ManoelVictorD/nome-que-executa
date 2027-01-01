import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, sugerir } from "../src/core.js";

// Tecnica metamorfica: relacao invariante ao variar a entrada, sem
// precisar conhecer a saida exata de cada caso.
test("metamorfico: sugerir e idempotente", () => {
  for (const nome of ["Meu Servidor; $(id)", "Acentuação É Teste", "a".repeat(120), "", "---"]) {
    assert.equal(sugerir(sugerir(nome)), sugerir(nome));
  }
});

test("metamorfico: acrescentar metacaractere nunca melhora o veredito", () => {
  const ordem = { ok: 0, "atenção": 1, risco: 2 };
  for (const base of ["servidor", "meu servidor", "Servidor"]) {
    const antes = ordem[analisar({ nome: base }).nível];
    for (const perigoso of [";", "|", "&", "$", "`"]) {
      const depois = ordem[analisar({ nome: base + perigoso + "id" }).nível];
      assert.ok(depois >= antes, base + perigoso);
      assert.equal(analisar({ nome: base + perigoso + "id" }).nível, "risco");
    }
  }
});

// Tecnica golden: saida esperada versionada, conferida campo a campo.
test("golden: veredito completo do exemplo perigoso", () => {
  const r = analisar({ nome: "meu-servidor; rm -rf /" });
  assert.equal(r.título, "Nome executa comando");
  assert.equal(r.nível, "risco");
  assert.deepEqual(r.itens, [
    { rótulo: "Nome analisado", valor: "meu-servidor; rm -rf /" },
    { rótulo: "Caracteres perigosos", valor: ";" },
    { rótulo: "Nome sugerido", valor: "meu-servidor-rm--rf" },
    { rótulo: "Tamanho", valor: "22" },
  ]);
  assert.deepEqual(r.série, [22, 1, 19]);
});

// Tecnica diferencial: implementacao de referencia independente, escrita
// so para o teste, concorda com o nucleo num corpus variado.
function referenciaSugerir(nome) {
  const limpo = String(nome || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .split("")
    .map((c) => (/[a-z0-9_-]/.test(c) ? c : "-"))
    .join("")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64)
    .replace(/-$/, "");
  return limpo || "servidor-sem-nome";
}

test("diferencial: sugerir concorda com a referencia no corpus", () => {
  const corpus = ["servidor", "Meu Servidor", "a;b|c&d", "acentuação", "UPPER_case-1",
    "  espacos  ", "nome.com.pontos", "x".repeat(80), "servidor_2", "é", ""];
  for (const nome of corpus) {
    assert.equal(sugerir(nome), referenciaSugerir(nome), nome);
  }
});

// Tecnica combinatorial pairwise: pares de caracteristicas do nome
// (caixa, espaco, metacaractere, tamanho) combinados dois a dois.
test("combinatorial pairwise: pares de caracteristicas decidem o nivel", () => {
  const casos = [
    [{ nome: "servidor" }, "ok"],
    [{ nome: "Servidor" }, "atenção"],
    [{ nome: "meu servidor" }, "atenção"],
    [{ nome: "Meu Servidor" }, "atenção"],
    [{ nome: "servidor;id" }, "risco"],
    [{ nome: "Servidor;id" }, "risco"],
    [{ nome: "meu servidor;id" }, "risco"],
    [{ nome: "a".repeat(200) }, "ok"],
    [{ nome: "A".repeat(200) }, "atenção"],
    [{ nome: "a".repeat(199) + ";" }, "risco"],
  ];
  for (const [entrada, nivel] of casos) {
    assert.equal(analisar(entrada).nível, nivel, entrada.nome.slice(0, 30));
  }
});
