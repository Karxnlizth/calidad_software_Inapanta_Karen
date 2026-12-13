const { generarCodigoMision, transferirEnergia} =
    require('../../../src/matchers/07_string/codigos');
describe('Prueba generar ficha armadura', () => {
    test('El codigo comienza con SHIELD', () =>{
        const resultado = generarCodigoMision('Alta', 25)
        console.log(resultado);
        expect(resultado).toMatch(/^SHIELD/);
    });


});

describe('Transferencia de Energia', () => {
    test('Transfiere energia correctamente', () =>{
        const resultado = transferirEnergia(80,40,20);
        console.log(resultado);
        expect(resultado).toEqual({
            energiaOrigen: 60,
            energiaDestino:60
        });
    });

    test('Rechaza una transferencia de cero unidades', () =>{
        expect (()=>{
            transferirEnergia(20,40,-30);
        }).toThrow("La cantidad debe ser mayor que cero")
    });
    test('Rechaza una transferencia de energia insuficiente', () =>{
        expect (()=>{
            transferirEnergia(20,40,30);
        }).toThrow("Energia insuficiente")
    });

    test('Impide superar la capacidad maxima', () =>{
        expect (()=>{
            transferirEnergia(80,90,20);
        }).toThrow("Capacidad maxima superada")
    });

    test('Comprueba el tip de excepcion', () =>{
        expect (()=>{
            transferirEnergia(80,90,20);
        }).toThrow(Error)
    });

});
