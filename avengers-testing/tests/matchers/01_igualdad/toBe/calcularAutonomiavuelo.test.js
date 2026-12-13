const { calcularAutonomiaVuelo } = require('../../../../src/matchers/01_igualdad/toBe/calcularAutonomiavuelo');

describe('Autonomia de vuelo', () => {
    test('Calculo de los minutos de vuelo', () => {
        const energia = 100;
        const consumo = 5;
        const resultado = calcularAutonomiaVuelo(energia, consumo);
        expect(resultado).toBe(17);
    });

    test('Calculo de los minutos de vuelo con reserva', () => {
        const resultado=
        calcularAutonomiaVuelo(20, 5);
        expect(resultado).toBe(1);
    });
});