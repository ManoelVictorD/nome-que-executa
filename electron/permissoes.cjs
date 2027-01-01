// Decisao de permissao do renderer: o verificador nao usa camera,
// microfone, geolocalizacao, notificacao nem qualquer permissao web.
// Negar por padrao, sem excecao nomeada, e a regra inteira.
function permitirPedidoDePermissao() { return false; }
module.exports = { permitirPedidoDePermissao };
