function calcularPoderMjolnir(
  energiaBase, cantidadRayos, hayTormenta) {
  let poder=energiaBase+cantidadRayos*25;
  if (hayTormenta){
    poder*=1.5;
  }

  return poder;
}

function calcularProduccionEnergetica(
  moduloPrincipal,
  moduloSecundario,
  moduloAuxiliar
) {
  return moduloPrincipal+
    moduloSecundario+
    moduloAuxiliar
}

module.exports = {
  calcularPoderMjolnir,
  calcularProduccionEnergetica
};
