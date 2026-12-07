function registrarVuelosAeropuerto(
    nombre, dificultad, descripcion) {
    return {
        nombre: nombre,
        dificultad: dificultad,
        descripcion: descripcion,
        completada: false,
        recompensa: dificultad * 100
    };
}

module.exports = {registrarVuelosAeropuerto};