import { mkdirSync, cpSync, existsSync } from "node:fs";
mkdirSync("dist", { recursive: true });
for (const p of ["index.html", "favicon.svg", "manifest.webmanifest", "robots.txt", "sitemap.xml", "src", "data"]) {
  if (existsSync(p)) cpSync(p, "dist/" + p, { recursive: true });
}
// Conteudo de public/ e publicado na raiz: e assim que
// .well-known/security.txt responde no endereco esperado.
if (existsSync("public")) cpSync("public", "dist", { recursive: true });
console.log("build OK em dist/");
