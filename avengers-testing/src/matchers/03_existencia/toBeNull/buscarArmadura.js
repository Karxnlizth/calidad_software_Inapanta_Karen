function buscarArmadura(armaduras, modelo) {
  const armaduraEncontrada = armaduras.find((elemento) => elemento.modelo === modelo);
  return armaduraEncontrada || null;
}

module.exports = {
  buscarArmadura,
};