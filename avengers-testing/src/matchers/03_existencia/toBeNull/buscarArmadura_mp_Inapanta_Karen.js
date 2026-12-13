function buscarAeronave(aeronaves, codigoVuelo) {
  const encontrada = aeronaves.find((elemento) => elemento.codigoVuelo === codigoVuelo);

  return encontrada || null;
}

module.exports = { buscarAeronave };