function costoTotalCombustible(cantidad, costo, impuesto) {
  const subtotal = cantidad * costo;
  const total = subtotal + subtotal * (impuesto / 100);
  return total;
}

module.exports = { costoTotalCombustible };