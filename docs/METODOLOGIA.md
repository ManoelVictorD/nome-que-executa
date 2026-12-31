# Metodologia

Dor e fonte: CVE-2026-160584, divulgada em 27/12/2026: nome de servidor MCP com metacaractere de shell vira comando no hook de health-check do ECC anterior a 2.2.2 (nota do painel).

Regras de negócio ficam em `src/core.js`, testáveis sem navegador. A tela só coleta, mostra e exporta. Número que a fonte não pública é null ou não publicado. Validade dos dados até 30/01/2027, com gate de frescor.
