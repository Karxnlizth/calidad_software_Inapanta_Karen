function calcularEdad(
    anioActual,
    anioNacimiento) {
        const edad= anioActual - anioNacimiento
        return edad;
    
}

module.exports = { calcularEdad};