function calcularEmpujeVuelo(empujeBase, rafagasViento, hayVientoCruzado) {
  let empuje = empujeBase + rafagasViento * 30;
  if (hayVientoCruzado) {
    empuje *= 1.25;
  }

  return empuje;
}

function calcularCargaCombustible(tanquePrincipal, tanqueAuxiliar, tanqueReserva) {
  return tanquePrincipal + tanqueAuxiliar + tanqueReserva;
}

function procesarLecturaAltitud(lectura) {
  return Number(lectura);
}

module.exports = {
  calcularEmpujeVuelo,
  calcularCargaCombustible,
  procesarLecturaAltitud,
};