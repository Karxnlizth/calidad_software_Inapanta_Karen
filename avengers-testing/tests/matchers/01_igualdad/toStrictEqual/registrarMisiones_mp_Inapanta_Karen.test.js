const { registrarVuelosAeropuerto } = require('../../../../src/matchers/01_igualdad/toStrictEqual/registrarMisiones_mp_Inapanta_Karen');
describe('Registro de vuelos en aeropuerto', () => {

    test('Se registra un nuevo vuelo en aeropuerto con los datos proporcionados', () => {
        const nombre = 'Vuelo de prueba';
        const dificultad = 5;
        const descripcion = 'Descripción de vuelo en aeropuerto';
        const resultado = registrarVuelosAeropuerto(
            nombre, dificultad, descripcion);
        expect(resultado).toStrictEqual({
            nombre: "Vuelo de prueba",
            dificultad: 5,
            descripcion: "Descripción de vuelo en aeropuerto",
            completada: false,
            recompensa: 500
        });
    });
});