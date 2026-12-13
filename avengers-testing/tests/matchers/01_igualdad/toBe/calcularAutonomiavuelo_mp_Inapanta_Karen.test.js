const { calcularAutonomiaVueloAeropuerto } = require('../../../../src/matchers/01_igualdad/toBe/calcularAutonomiavuelo_mp_Inapanta_Karen');
describe('Autonomia de vuelo avion aeropuerto',()=>{

    test('Calculo dlos minutos de vuelo en ruta aerea',() => {
        const energia = 100;
        const consumo = 5;
        const resultado =
            calcularAutonomiaVueloAeropuerto(energia, consumo);
        expect(resultado). toBe(17);

    });
    test('Calculo los minutos de vuelo con reserva de pista',() => {
        const resultado =
            calcularAutonomiaVueloAeropuerto(20,5);
        expect(resultado).toBe(1);
    });

    test('Calculo los minutos de vuelo con reserva insuficiente en aeropuerto',() =>{
        const resultado =
            calcularAutonomiaVueloAeropuerto(10,5);
            expect(resultado).toBe(0);
    });
});