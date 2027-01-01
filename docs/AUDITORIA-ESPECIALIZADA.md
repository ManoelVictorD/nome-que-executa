# Auditoria especializada: Nome que executa

Reauditoria de 31/12/2026, executada sobre a árvore corrigida nesta
passada. Cada veredito cita o que foi rodado ou conferido de verdade,
com arquivo e número. Disciplina sem superfície neste produto não
ganha linha: o produto não tem servidor, API nem integração entre
front e back, porque a análise é 100% local.

## Vereditos de 31/12/2026

- AUD-01 PASSA: design e personalidade próprios, identidade terminal com paleta `#101820`, `#7ac74f` e `#e0a458` e 6 tokens conferidos por `npm run design-lint`, sem paleta da consultoria e sem molde genérico, decisão registrada em `docs/DESIGN.md`.
- AUD-02 PASSA: layout com screenshot desktop 1440, tablet 768 e mobile 390 capturado e comparado à baseline em `tests/visual/visual-baselines/` pelo job qa-visual, com overflow horizontal medido e teto de diff visual de 2% em `scripts/qa-visual.mjs`.
- AUD-03 PASSA: UX e navegação exercitados no fluxo real de analisar, com estados vazio, carregando e erro testados no QA visual, foco devolvido ao campo no erro e alvos de toque de 48px em `src/styles.css`.
- AUD-04 PASSA: acessibilidade conferida com axe-core reprovando critical e serious nos 3 viewports, contraste dos tokens, cores forçadas e budget de performance medido de 5647 de 120000 bytes gzip em `scripts/perf-budget.mjs`.
- AUD-05 PASSA: front-end com console silencioso provado por `scripts/console-check.mjs` escutando console e pageerror, lint e typecheck verdes, nenhum HTML montado com dado externo em `src/app.js`.
- AUD-06 PASSA: segurança dos dados e da entrada conferida com validação e limite de 200 caracteres em `src/core.js`, contrato de dados executável sobre `data/fonte.json`, CodeQL e fuzz de 3000 entradas hostis sem quebrar o contrato.
- AUD-08 PASSA: arsenal aplicado com cadeia referência, decisão e evidência em `docs/ARSENAL-APLICADO.md`, incluindo desktop local seguro, nome MCP como entrada não confiável e ferramenta local sem nuvem.
- AUD-09 PASSA: verificação cética independente tentou refutar os vereditos rodando a suíte de 12 testes, a mutação de 10 mutants com 10 mortos, a cobertura medida de 100% e o auto-teste de link quebrado de `scripts/check-links.py`, sem encontrar PASSA sem evidência.
