function generarCodigoVuelo(categoria, numeroVuelo) {
  const numero = String(numeroVuelo).padStart(4, '0');
  return `AIRPORT-${categoria.toUpperCase()}-${numero}`;
}

function transferirCombustible(combustibleOrigen, combustibleDestino, cantidad) {
  if (cantidad <= 0) {
    throw new Error('La cantidad debe ser mayor que cero');
  }
  if (cantidad > combustibleOrigen) {
    throw new Error('Combustible insuficiente');
  }
  if (combustibleDestino + cantidad > 100) {
    throw new Error('Capacidad maxima superada');
  }
  return {
    combustibleOrigen: combustibleOrigen - cantidad,
    combustibleDestino: combustibleDestino + cantidad,
  };
}

module.exports = {
  generarCodigoVuelo,
  transferirCombustible,
};