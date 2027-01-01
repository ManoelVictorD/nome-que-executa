# Modelo de ameaças de nome-que-executa

## Ativos
Código, dados versionados em `data/` e a confiança de quem usa a demonstração.

## Ameaças e controles
- Entrada hostil nos campos: núcleo valida, limita tamanho e nunca monta HTML com dado externo.
- Cópia indevida do repositório: canário A49 https://canarytokens.com/tags/about/static/vxooowbb4o12v5vsuu3jw9abs/index.html plantado aqui e no README, nunca acessado pela equipe.
- Segredo vazado: secret scanning, push protection e gitleaks no CI.
- Dependência comprometida: zero dependência de runtime, Actions fixadas por SHA, Dependabot semanal.
- Dado vencido apresentado como atual: frescor com validade e workflow que reprova ao vencer.
- Cybersecurity do produto: CSP restrita, sem coleta, sem conta, sem rede com dado do usuário.

## Fora do recorte
Bancada física, integração com sistema oficial e aconselhamento profissional ficam fora, declarados no README.

## Catálogo A57 a A64 aplicado a este produto

Probabilidade baixa nunca exclui ameaça: cada item abaixo tem controle
com caminho de arquivo ou N/A por superfície inexistente nomeada.

| Item | O que significa aqui | Controle ou N/A |
|---|---|---|
| A57 cobertura por catálogo | matriz viva das ameaças do nome de servidor MCP que vira comando | esta seção, com ameaças e controles acima e `docs/MATRIZ-TESTES.md` |
| A58 ASVS por risco | app local sem login e sem dado pessoal: nível L1 aplicável | validação e limite de 200 caracteres em `src/core.js`, CSP restrita em `index.html`, saída só por textContent em `src/app.js` |
| A59 LLM, agente e MCP | o produto trata justamente a fronteira MCP: nome de servidor é entrada não confiável que pode virar comando no health-check de outra ferramenta | classificação de metacaractere e sugestão segura em `src/core.js`, testes em `tests/core.test.mjs` e `tests/antecipatorios.test.mjs`; sem LLM próprio, sem tool executada, sem prompt: superfície de agência inexistente |
| A60 KEV e inventário | dependência vulnerável conhecida explorada não pode ficar no lockfile | SBOM CycloneDX no CI, `npm audit --audit-level=high`, Dependabot npm e github-actions em `.github/dependabot.yml`, Socket em `.github/workflows/socket.yml` |
| A61 SLSA e proveniência | sem release pública de binário: a entrega é o site estático e o código no GitHub | N/A por superfície inexistente de release; Actions pinadas por SHA e `.github/workflows/actions.lock` cobrem a cadeia de build |
| A62 superfícies | desktop Electron e web estática existem; cloud, Kubernetes, IoT e mobile nativo não | Electron com sandbox, contextIsolation, nodeIntegration desligado e permissão web negada por padrão em `electron/main.cjs`; demais superfícies N/A nomeadas |
| A63 humano | engenharia social contra quem mantém o repositório e mudança sensível sem revisão | CODEOWNERS com pastas de agente e workflows em `.github/CODEOWNERS`, reporte privado em `SECURITY.md` e `public/.well-known/security.txt` |
| A64 detecção e resposta | queda do site, segredo vazado ou nome perigoso não detectado precisam de sinal e procedimento | uptime horário em `.github/workflows/uptime.yml`, gitleaks e TruffleHog em `.github/workflows/secret-scan.yml`, procedimento em `docs/RUNBOOK.md` e `INCIDENT-RESPONSE.md` |

## A65: matriz de testes por camadas

A matriz A65 completa, com comando real e estado honesto por camada,
está em `docs/MATRIZ-TESTES.md`.
