import { CONFIG, analisar } from "./core.js";
/** @param {string} s @returns {HTMLElement} */
const $ = (s) => /** @type {HTMLElement} */ (document.querySelector(s));
const form = /** @type {HTMLFormElement} */ ($("#form"));
const resultado = $("#resultado");
const estado = $("#estado");

/** @param {{id: string, rótulo: string, tipo: string, padrão?: string}} c */
function campo(c) {
  const wrap = document.createElement("div");
  const lab = document.createElement("label");
  lab.htmlFor = "f-" + c.id;
  lab.textContent = c.rótulo;
  wrap.append(lab);
  const el = document.createElement("input");
  el.type = c.tipo;
  el.id = "f-" + c.id;
  el.name = c.id;
  el.autocomplete = "off";
  if (c.padrão !== undefined) el.value = c.padrão;
  wrap.append(el);
  return wrap;
}
for (const c of CONFIG.campos) form.append(campo(c));
const btn = document.createElement("button");
btn.type = "submit";
btn.textContent = "Analisar agora";
form.append(btn);

/** @type {ReturnType<typeof analisar> | null} */
let último = null;

// Estado vazio: nenhuma análise ainda, com a próxima ação nomeada.
function mostrarVazio() {
  resultado.className = "card estado-vazio";
  resultado.dataset.estado = "vazio";
  resultado.setAttribute("aria-busy", "false");
  resultado.replaceChildren();
  const h = document.createElement("h2");
  h.textContent = "Resultado";
  const p = document.createElement("p");
  p.textContent = "Nenhuma análise ainda. Informe o nome do servidor MCP e toque em Analisar agora: o veredito aparece aqui, sem sair do seu aparelho.";
  resultado.append(h, p);
}

// Estado carregando: skeleton com altura reservada, sem salto de layout.
function mostrarCarregando() {
  resultado.className = "card estado-carregando";
  resultado.dataset.estado = "carregando";
  resultado.setAttribute("aria-busy", "true");
  resultado.replaceChildren();
  const h = document.createElement("h2");
  h.textContent = "Analisando o nome";
  resultado.append(h);
  for (let i = 0; i < 3; i++) {
    const linha = document.createElement("div");
    linha.className = "skeleton";
    linha.setAttribute("aria-hidden", "true");
    resultado.append(linha);
  }
  estado.textContent = "Analisando...";
}

/** Estado de erro: explica o que faltou e devolve o foco para corrigir.
 * @param {string} mensagem */
function mostrarErro(mensagem) {
  resultado.className = "card estado-erro";
  resultado.dataset.estado = "erro";
  resultado.setAttribute("aria-busy", "false");
  resultado.replaceChildren();
  const h = document.createElement("h2");
  h.textContent = "Não foi possível analisar";
  const p = document.createElement("p");
  p.textContent = mensagem;
  resultado.append(h, p);
  estado.textContent = "Erro: " + mensagem;
  const campoNome = document.getElementById("f-nome");
  if (campoNome) campoNome.focus();
}

/** @param {ReturnType<typeof analisar>} r */
function mostrar(r) {
  último = r;
  resultado.className = "card nível-" + r.nível;
  resultado.dataset.estado = "sucesso";
  resultado.setAttribute("aria-busy", "false");
  resultado.replaceChildren();
  const h = document.createElement("h2");
  h.textContent = r.título;
  const p = document.createElement("p");
  p.textContent = r.resumo;
  resultado.append(h, p);
  const tab = document.createElement("table");
  for (const i of r.itens) {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.scope = "row";
    th.textContent = i.rótulo;
    const td = document.createElement("td");
    td.textContent = i.valor;
    tr.append(th, td);
    tab.append(tr);
  }
  resultado.append(tab);
  const ul = document.createElement("ul");
  for (const a of r.ações) {
    const li = document.createElement("li");
    li.textContent = a;
    ul.append(li);
  }
  resultado.append(ul);
  if (r.série && r.série.length) {
    const cap = document.createElement("p");
    cap.textContent = r.serieRotulo || "Série";
    resultado.append(cap);
    const max = Math.max(...r.série.map((x) => Math.abs(x)), 1);
    const div = document.createElement("div");
    div.className = "barras";
    div.setAttribute("role", "img");
    div.setAttribute("aria-label", (r.serieRotulo || "Série") + ": " + r.série.join(", "));
    for (const v of r.série) {
      const b = document.createElement("div");
      b.className = "barra";
      b.style.height = Math.max(4, Math.abs(v) / max * 120) + "px";
      const s = document.createElement("span");
      s.textContent = String(Math.round(v * 10) / 10);
      b.append(s);
      div.append(b);
    }
    resultado.append(div);
  }
  estado.textContent = "Análise concluída: " + r.título;
}

mostrarVazio();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  /** @type {Record<string, string>} */
  const v = {};
  for (const c of CONFIG.campos) {
    const el = /** @type {HTMLInputElement | null} */ (document.getElementById("f-" + c.id));
    v[c.id] = el ? el.value : "";
  }
  if (!String(v.nome || "").trim()) {
    mostrarErro("O nome do servidor MCP está vazio. Escreva o nome exatamente como ele está na configuração e analise de novo.");
    return;
  }
  mostrarCarregando();
  btn.disabled = true;
  // A análise é local e imediata; o respiro curto deixa o estado de
  // carregando ser percebido e anunciado, sem travar a tela.
  setTimeout(() => {
    try {
      mostrar(analisar(v));
      const hist = JSON.parse(localStorage.getItem("histórico") || "[]");
      hist.unshift({ quando: new Date().toISOString(), título: último ? último.título : "" });
      localStorage.setItem("histórico", JSON.stringify(hist.slice(0, 20)));
    } catch {
      mostrarErro("Algo falhou ao analisar. Confira o nome informado e tente de novo: nada foi enviado para servidor nenhum.");
    } finally {
      btn.disabled = false;
    }
  }, 300);
});

$("#exportar").addEventListener("click", () => {
  if (!último) { estado.textContent = "Analise primeiro para exportar."; return; }
  const blob = new Blob([JSON.stringify(último, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "resultado.json";
  a.click();
  URL.revokeObjectURL(a.href);
});
$("#limpar").addEventListener("click", () => {
  localStorage.removeItem("histórico");
  estado.textContent = "Histórico local apagado.";
});
