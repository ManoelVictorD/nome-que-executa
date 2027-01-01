# Nome que executa

Verificador desktop local de nomes de servidor MCP: aponta metacaractere de shell, sugere nome seguro e explica o risco antes do health-check rodar.

![CI](https://github.com/ManoelVictorD/nome-que-executa/actions/workflows/ci.yml/badge.svg)

## Dor que resolve

CVE-2026-160584, divulgada em 27/12/2026: nome de servidor MCP com metacaractere de shell vira comando no hook de health-check do ECC anterior a 2.2.2 (nota do painel).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/nome-que-executa/ ou rode localmente:

```bash
npm ci --ignore-scripts
npm test
npm run typecheck
npm run build
```

Tipo do programa diário: Desktop. Tudo roda localmente, sem conta e sem enviar dado pessoal para servidor. Ferramenta educativa: não substitui orientação profissional da área.

## Fonte, recorte e frescor

Fatos, fonte e data em `data/fonte.json`, atualizado em 31/12/2026 e válido até 30/01/2027. O script `npm run check:frescor` reprova depois do vencimento. O que a fonte não pública aparece como não publicado ou null, nunca como zero inventado.

## Segurança

Veja `SECURITY.md`, `THREAT-MODEL.md`, a matriz de testes em `docs/MATRIZ-TESTES.md` e a operação em `docs/RUNBOOK.md`. Contato de segurança publicado em `.well-known/security.txt`. Canário de detecção A49 plantado neste repositório: https://canarytokens.com/tags/about/static/vxooowbb4o12v5vsuu3jw9abs/index.html (não acesse; é tripwire de detecção de cópia indevida).

## Licença

MIT.
