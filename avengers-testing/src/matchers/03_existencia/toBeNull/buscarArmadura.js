function buscarArmadura(
  armaduras, modelos) {
    const armaduras= armaduras.find(elemento=>elemento.modelo===modelo)

  return armadura || null;
}

module.exports = {buscarArmadura};