# Runbook de operação: Nome que executa

Este roteiro é de quem mantém o verificador de nomes de servidor MCP.
Ele cobre a subida da demonstração, a conferência de saúde, o
diagnóstico quando algo quebra, a volta para a versão anterior e quem
chamar. Comandos são os reais deste repositório, rodados da raiz.

## O que está no ar e onde

A demonstração pública é uma página estática publicada pelo workflow
`pages.yml` a partir de `dist/`, gerado por `npm run build`. O mesmo
`index.html` roda no desktop Electron, cujo processo principal fica em
`electron/main.cjs`. Não há servidor, banco nem conta: se a página
abriu, a análise roda no aparelho de quem usa. O único dado versionado
é `data/fonte.json`, com a fonte da CVE-2026-160584 e validade até
2027-01-30.

## Subida de uma versão nova

1. Rode a bateria local inteira antes de empurrar: `npm ci --ignore-scripts`,
   `npm test`, `npm run test:coverage`, `npm run typecheck`,
   `npm run lint`, `npm run contrato-dados`, `npm run fuzz` e
   `npm run mutation`. Qualquer vermelho para a subida aqui.
2. Confira o build e o arquivo de contato de segurança na saída:
   `npm run build` e depois verifique que `dist/.well-known/security.txt`
   existe e começa com a linha de contato.
3. Empurre para a branch principal. O workflow `ci.yml` roda qualidade,
   auditoria de dependências, SBOM, console silencioso e QA visual nos
   três tamanhos de tela. O workflow `pages.yml` publica a demonstração.
4. Só considere a versão no ar depois de abrir a página publicada e
   analisar o nome de exemplo: o veredito precisa dizer que o nome
   executa comando, porque o exemplo contém ponto e vírgula.

## Conferência de saúde

O workflow `uptime.yml` faz health-check de hora em hora: a página
responde 200, o HTML traz o título e a CSP, e o security.txt responde
200. Falha abre uma issue de alerta com o título de monitoramento,
sem duplicar se já houver uma aberta. Para conferir na mão, os mesmos
três endereços são a página inicial, o security.txt em
`.well-known/security.txt` e a aba de Actions do repositório, onde
`ci.yml`, `zap.yml` e `socket.yml` mostram o estado da última subida.
O frescor do dado tem vigia própria: `frescor.yml` reprova quando
`data/fonte.json` vencer, e `npm run check:frescor` mostra a data.

## Diagnóstico quando algo quebra

- Página fora do ar ou em branco: abra a aba de Actions e veja se
  `pages.yml` falhou na publicação ou se `ci.yml` barrou antes. Se a
  publicação passou e a tela está em branco, rode `npm run build` e
  sirva `dist/` localmente para reproduzir; o job de console silencioso
  aponta erro de JavaScript com a mensagem exata.
- Veredito errado para um nome conhecido: reproduza no núcleo com
  `node --test tests/core.test.mjs` e acrescente o caso como teste
  antes de corrigir `src/core.js`. Nome com metacaractere tem que ser
  risco; nome limpo em minúsculas tem que ser ok.
- QA visual vermelho por diferença de imagem: baixe o artefato
  visual-actual do run, olhe os três screenshots e decida se a mudança
  é defeito ou desenho novo. Desenho novo aprovado atualiza a baseline
  com `node scripts/qa-visual.mjs --update-baseline`, nunca no escuro.
- Alerta de dependência: leia o alerta, atualize a dependência de
  verdade em `package.json` e `package-lock.json` juntos e rode
  `npm test`. Nunca dispense alerta sem corrigir.
- Segredo apontado por gitleaks ou TruffleHog: trate como vazado,
  revogue na origem, corrija o código e registre no `CHANGELOG.md`.

## Rollback para a versão anterior

Não há migração nem estado no servidor, então rollback é republicar o
commit anterior conhecido bom. Identifique o último commit com CI
verde e página conferida, reverta o commit defeituoso com um commit
novo de reversão e empurre: `pages.yml` republica a demonstração a
partir dele. Depois da reversão, repita a conferência de saúde
inteira e a análise do nome de exemplo na página publicada. Se o
defeito estiver só no dado, corrija `data/fonte.json`, rode
`npm run contrato-dados` e `npm run check:frescor` e suba a correção,
sem tocar no código.

## Contatos e escalação

Quem mantém é o dono do repositório, ManoelVictorD, e toda mudança em
workflows, pastas de agente e processo principal passa por ele pelo
`CODEOWNERS`. Vulnerabilidade se reporta pelo canal privado do GitHub
indicado em `SECURITY.md` e no security.txt publicado, nunca em issue
pública com detalhe explorável. Incidente confirmado segue também o
`INCIDENT-RESPONSE.md`: confirmar o fato na fonte, tirar do ar o que
estiver errado, corrigir na origem, reverificar e registrar no
`CHANGELOG.md` o que mudou e por quê.
