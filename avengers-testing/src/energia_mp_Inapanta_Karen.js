function calcularEnergiaRadarAeropuerto(
    energiaInicial,
    cantidadPulsosRadar,
    consumoPorPulso) {
    const energiaConsumida = cantidadPulsosRadar * consumoPorPulso;
    const energiaRestante = energiaInicial - energiaConsumida;
    return energiaRestante;
}

module.exports = { calcularEnergiaRadarAeropuerto };