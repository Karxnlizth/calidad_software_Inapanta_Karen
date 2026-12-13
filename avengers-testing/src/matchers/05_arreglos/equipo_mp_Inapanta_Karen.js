function obtenerTripulantesDisponibles(tripulantes) {
  return tripulantes
    .filter((tripulante) => tripulante.combustible && !tripulante.enVuelo)
    .map((tripulante) => tripulante.nombre);
}

function obtenerObjetosTripulantesDisponibles(tripulantes) {
  return tripulantes.filter(
    (tripulante) => tripulante.combustible >= 50 && !tripulante.enVuelo
  );
}

module.exports = {
  obtenerTripulantesDisponibles,
  obtenerObjetosTripulantesDisponibles,
};