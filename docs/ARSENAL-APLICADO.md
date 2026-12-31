# Arsenal aplicado em nome-que-executa

Cadeia referência, decisão e evidência (A105 e reforço do Manoel em 31/12/2026 10:14). Arsenal é para aplicar, não para colecionar.

## tauri-apps/tauri (arsenal, Desktop)
- Decisão sustentada: desktop local e seguro por padrão; Electron aqui com isolamento ligado.
- Evidência no produto: electron/main.cjs com contextIsolation, sandbox e nodeIntegration desligado.

## modelcontextprotocol/typescript-sdk (arsenal, MCP)
- Decisão sustentada: nome de servidor MCP é entrada não confiável.
- Evidência no produto: src/core.js classifica metacaractere e sugere nome seguro.

## ActivityWatch/activitywatch (A108, 31/12)
- Decisão sustentada: ferramenta local sem enviar dado para nuvem.
- Evidência no produto: análise 100% local, sem conta e sem rede com o nome analisado.
