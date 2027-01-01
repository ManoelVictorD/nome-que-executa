# Especialistas por disciplina: Nome que executa

Parecer de 31/12/2026, com evidência no repositório. N/A só por
superfície inexistente nomeada na linha. Referência e evidência de cada
veredito estão na própria linha e nos arquivos citados.

| Código | Disciplina | Veredito | Evidência |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor da CVE-2026-160584 declarada no README, fonte e validade em `data/fonte.json`, veredito em linguagem simples em `src/core.js` |
| ESP-02 | Arquitetura de software | PASSA | núcleo puro e testável em `src/core.js`, tela em `src/app.js`, processo principal isolado em `electron/main.cjs` |
| ESP-03 | UX, UI e design system | PASSA | identidade terminal própria em `docs/DESIGN.md`, 6 tokens em `src/styles.css`, estados vazio, carregando e erro na interface |
| ESP-04 | Front-end | PASSA | sem HTML montado com dado externo, CSP restrita em `index.html`, typecheck com checkJs verde em 31/12/2026 |
| ESP-05 | Back-end e API | N/A | sem servidor e sem API por desenho: superfície inexistente, análise local |
| ESP-06 | Dados e BI | PASSA | contrato de dados executável em `scripts/contrato-dados.mjs` sobre `data/fonte.json`, frescor com validade 2027-01-30 |
| ESP-07 | Mobile e PWA | PASSA | manifest em `manifest.webmanifest`, layout conferido em 390px no QA visual de `scripts/qa-visual.mjs`; app nativo N/A |
| ESP-08 | Desktop | PASSA | Electron declarado em devDependencies, sandbox e contextIsolation ligados, permissão web negada por padrão em `electron/main.cjs` com teste |
| ESP-09 | IoT e embarcados | N/A | sem firmware nem hardware: superfície inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | workflows pinados por SHA com `actions.lock`, permissões mínimas, uptime horário e rollback em `docs/RUNBOOK.md` |
| ESP-11 | Segurança ofensiva | PASSA | fuzz de 3000 entradas hostis, testes adversariais de metacaractere e canário A49 plantado sem acesso |
| ESP-12 | Segurança defensiva e AppSec | PASSA | CodeQL, gitleaks, TruffleHog verificado, ZAP com fail_action true e CSP via meta |
| ESP-13 | Privacidade, LGPD e governança de IA Aplicada | PASSA | zero coleta e zero rede com o nome analisado, histórico local só com título e data, `PRIVACY.md` |
| ESP-14 | QA e testes | PASSA | 12 testes, cobertura medida de 100%, mutação 10 de 10, matriz completa em `docs/MATRIZ-TESTES.md` |
| ESP-15 | Performance | PASSA | orçamento gzip medido de 5647 de 120000 bytes, `npm run perf-budget` no CI |
| ESP-16 | Acessibilidade | PASSA | axe-core no QA visual, foco visível, cores forçadas em `src/styles.css`, alvos de toque de 48px |
| ESP-17 | Código limpo e higiene | PASSA | lint e typecheck reais no CI, nenhum arquivo de código acima de 800 linhas, sem TODO órfão |
| ESP-18 | Documentação e DX | PASSA | README com uso executável, modelo de ameaças, matriz de testes, runbook e metodologia |
| ESP-19 | Release e supply chain | PASSA | lockfile versionado, SBOM CycloneDX no CI, Dependabot npm e github-actions, Socket firewall |
| ESP-20 | Observabilidade e incidente | PASSA | uptime com issue de alerta, console silencioso provado, procedimento em `docs/RUNBOOK.md` |
| ESP-21 | Dados, ML e IA Aplicada | N/A | sem modelo nem ML real: superfície inexistente, a regra é determinística em `src/core.js` |

Arsenal aplicado: a cadeia referência, decisão e evidência está em
`docs/ARSENAL-APLICADO.md`, preservada nesta passada.
