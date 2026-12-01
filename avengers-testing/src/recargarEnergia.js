function recargarEnergia(
    energiaActual, 
    recargada) {
        const energiaTotal =
            energiaActual + recargada;
        return energiaTotal;
    }

    module.exports = { recargarEnergia };