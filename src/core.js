const PERIGOSOS=/[;|&$`\\"'<>(){}\[\]*?!~#\n\r]/;
/**
 * Sugere um nome seguro de servidor MCP a partir do nome informado.
 * @param {unknown} nome
 * @returns {string}
 */
export function sugerir(nome){ return String(nome||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,64)||"servidor-sem-nome"; }
/**
 * Analisa o nome de um servidor MCP e classifica o risco de ele virar
 * comando quando outra ferramenta monta linha de shell com esse nome.
 * @param {{nome?: unknown}} v
 * @returns {{título: string, nível: string, resumo: string,
 *   itens: {rótulo: string, valor: string}[], ações: string[],
 *   série: number[], serieRotulo: string}}
 */
export function analisar(v){
 const nome=String(v.nome||"").slice(0,200);
 /** @type {string[]} */
 const achados=[]; for(const ch of nome){ if(PERIGOSOS.test(ch)&&!achados.includes(ch)) achados.push(ch); }
 const espaco=nome.includes(" "); const risco=achados.length>0; const nível=risco?"risco":espaco||nome!==nome.toLowerCase()?"atenção":"ok";
 return {título:risco?"Nome executa comando":nível==="atenção"?"Nome pede ajuste":"Nome seguro",nível,resumo:risco?"Metacaractere de shell no nome pode virar comando quando outra ferramenta monta linha de shell com ele, como no caso CVE-2026-160584 divulgado em 27/12/2026.":"Sem metacaractere de shell. Mantenha nome curto, minusculo e com hifen.",itens:[{rótulo:"Nome analisado",valor:nome||"(vazio)"},{rótulo:"Caracteres perigosos",valor:achados.join(" ")||"nenhum"},{rótulo:"Nome sugerido",valor:sugerir(nome)},{rótulo:"Tamanho",valor:String(nome.length)}],ações:["Renomeie para a sugestao e atualize a configuração.","Nunca monte comando de shell com nome vindo de configuração sem escapar ou validar."],série:[nome.length,achados.length,sugerir(nome).length],serieRotulo:"Tamanho, perigosos e sugestao"}; }
export const CONFIG={campos:[{id:"nome",rótulo:"Nome do servidor MCP",tipo:"text",padrão:"meu-servidor; rm -rf /"}]};
