# Matriz de testes A65: Nome que executa

Cada camada tem comando real deste repositório ou N/A por superfície
inexistente nomeada. Nada aqui é promessa: o comando roda no CI ou no
terminal de quem mantém.

| Camada | Evidência e comando | Estado |
|---|---|---|
| Unidade do núcleo | `npm test`, 12 testes em `tests/core.test.mjs`, `tests/antecipatorios.test.mjs` e `tests/electron-permissoes.test.mjs` | verde local em 31/12/2026 |
| Cobertura com threshold | `npm run test:coverage`, piso linhas 95, branches 90, funções 95 | medido 100% nos três em 31/12/2026 |
| Mutação | `npm run mutation`, 10 mutants semânticos em `src/core.js`, piso thresholds.break 80 | 10 de 10 mortos em 31/12/2026 |
| Antecipatórios | metamórfico, golden, diferencial e combinatorial pairwise em `tests/antecipatorios.test.mjs` | verde |
| Fuzz e propriedades | `npm run fuzz`, 3000 entradas hostis sem quebrar o contrato | verde |
| Contrato de dados | `npm run contrato-dados`, esquema, tipos, faixas e frescor de `data/fonte.json` | verde, válido até 2027-01-30 |
| Frescor | `npm run check:frescor` e workflow semanal `frescor.yml` | verde |
| Lint e typecheck | `npm run lint` e `npm run typecheck` (tsc com checkJs em `src/` e `electron/`) | verde |
| Design tokens | `npm run design-lint`, 6 tokens e sem paleta da consultoria | verde |
| Acessibilidade | axe-core em `scripts/qa-visual.mjs`, reprova critical e serious | no CI, job qa-visual |
| Visual e regressão | screenshot desktop 1440, tablet 768 e mobile 390, diff de pixels contra `tests/visual/visual-baselines/`, teto de 2% | no CI, job qa-visual |
| Estados da interface | vazio, carregando com skeleton e erro com recuperação exercitados em `scripts/qa-visual.mjs` | no CI, job qa-visual |
| Console silencioso | `scripts/console-check.mjs` escuta console e pageerror no fluxo completo | no CI, job console-check |
| Performance | `npm run perf-budget`, gzip medido de 5647 de 120000 bytes em 31/12/2026 | verde |
| Links íntegros | `python3 scripts/check-links.py --self-test` e `--retries 6`, workflow `links-integros.yml` | verde local, externos com aviso de rede local |
| SAST e segredo | CodeQL, gitleaks e TruffleHog verificado nos workflows | no CI |
| Dependências e SBOM | `npm audit --audit-level=high`, SBOM CycloneDX, Socket, dependency review e Scorecard | no CI |
| DAST | ZAP baseline com fail_action true contra o site publicado, gate de HIGH | no CI, workflow zap.yml |
| Uptime | health-check horário do site e do security.txt | workflow uptime.yml |
| Desktop Electron | permissão web negada por padrão testada em `tests/electron-permissoes.test.mjs`, handler real em `electron/main.cjs` | verde |
| API e servidor | sem servidor e sem API por desenho, análise 100% local | N/A, superfície inexistente |
| Banco de dados e migração | sem banco; histórico local é só título e data no navegador | N/A, superfície inexistente |
| Mobile nativo | sem app nativo; a demo web responde em 390px no QA visual | N/A, superfície inexistente |
| IoT e firmware | sem hardware, firmware ou bancada física | N/A, superfície inexistente |
| Carga e estresse | página estática sem backend; orçamento de bytes é o limite aplicável | N/A, superfície inexistente de serviço |
