const { app, BrowserWindow, session, shell } = require("electron");
const path = require("node:path");
const { permitirPedidoDePermissao } = require("./permissoes.cjs");

function protegerSessao() {
  const sessao = session.defaultSession;
  // Permissao web negada por padrao: nenhum pedido do renderer e
  // concedido, porque a analise de nome nao precisa de nenhuma.
  sessao.setPermissionRequestHandler((_webContents, _permissao, callback) => {
    callback(permitirPedidoDePermissao());
  });
  sessao.setPermissionCheckHandler(() => permitirPedidoDePermissao());
}

function janela() {
  const win = new BrowserWindow({
    width: 1100,
    height: 800,
    webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true },
  });
  // Navegacao para fora do arquivo local e janela nova: negadas. Link
  // externo, se um dia existir, abre no navegador do sistema.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (evento, url) => {
    if (!url.startsWith("file://")) evento.preventDefault();
  });
  win.loadFile(path.join(__dirname, "..", "index.html"));
}

app.whenReady().then(() => { protegerSessao(); janela(); });
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
