function generarFichaAeronave(matricula, combustible) {
  return {
    matricula,
    combustible,
    sistemas: {
      navegacion: combustible >= 30,
      radar: combustible >= 20,
      pilotoAutomatico: combustible >= 40,
    },
    estado: combustible >= 50 ? 'LISTA_DESPEGUE' : 'REPOSTAJE',
  };
}

module.exports = {
  generarFichaAeronave,
};