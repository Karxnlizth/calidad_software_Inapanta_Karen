function obtenerCombustibleVuelo(vuelos, codigoVuelo) {
  const vuelo = vuelos.find((item) => item.codigoVuelo === codigoVuelo);
  return vuelo?.combustible;
}

module.exports = { obtenerCombustibleVuelo };