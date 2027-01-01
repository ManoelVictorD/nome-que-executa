import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { permitirPedidoDePermissao } = require("../electron/permissoes.cjs");

test("electron nega toda permissao web por padrao", () => {
  for (const permissao of ["media", "geolocation", "notifications", "clipboard-read", "unknown"]) {
    assert.equal(permitirPedidoDePermissao(permissao), false, permissao);
  }
});
