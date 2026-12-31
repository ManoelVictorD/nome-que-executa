import {test} from "node:test"; import assert from "node:assert/strict";

import {analisar,sugerir} from "../src/core.js";
test("metacaractere e risco",()=>assert.equal(analisar({nome:"a;id"}).nível,"risco"));
test("nome limpo ok",()=>assert.equal(analisar({nome:"meu-servidor_1"}).nível,"ok"));
test("sugestao limpa",()=>assert.equal(sugerir("Meu Servidor; $(id)"),"meu-servidor-id"));
test("espaco e atenção",()=>assert.equal(analisar({nome:"meu servidor"}).nível,"atenção"));
test("vazio não quebra",()=>assert.ok(analisar({nome:""}).título));
test("extremo limitado",()=>assert.ok(analisar({nome:"a".repeat(500)}).itens[3].valor==="200"));
