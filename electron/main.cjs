const {app,BrowserWindow}=require("electron"); const path=require("node:path");
function janela(){ const win=new BrowserWindow({width:1100,height:800,webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true}});
 win.loadFile(path.join(__dirname,"..","index.html")); }
app.whenReady().then(janela); app.on("window-all-closed",()=>{ if(process.platform!=="darwin") app.quit(); });
