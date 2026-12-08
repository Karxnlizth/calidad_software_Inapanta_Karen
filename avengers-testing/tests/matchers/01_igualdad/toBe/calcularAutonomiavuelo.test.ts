const {calcularAutonomiaVuelo}=
    require('../../../src/matchers/toBe/calcularAutonomiavuelo');
describe('Autonomia de vuelo Iron Man',()=>{

    test('Calculo dlos minutos de vuelo',() => {
        const energia = 100;
        const consumo = 5;
        const resultado =
            calcularAutonomiaVuelo(energia, consumo);
        expect(resultado). toBe(17);

    });
    test('Calculo los minutos de vuelo con reserva',() => {
        const resultado =
            calcularAutonomiaVuelo(20,5);
        expect(resultado).toBe(1);
    });

    test('Calculo los minutos de vuelo con reserva insuficiente',() =>{
        const resultado =
            calcularAutonomiaVuelo(10,5);
            expect(resultado).toBe(0);
    });

});





