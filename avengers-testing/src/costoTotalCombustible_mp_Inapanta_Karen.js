function costoTotalCombustible(
    galonesVuelo,
    tarifaPista, impuestoAeropuerto){
        const subtotal =
            galonesVuelo * tarifaPista;
        const total =
            subtotal +(subtotal * impuestoAeropuerto);
        return total;
}

module.exports = { costoTotalCombustible};