const { generarFichaArmadura} =
    require('../../../src/matchers/06_objetos/fichaArmadura');
describe('Prueba generar ficha armadura', () => {

    test('Contiene la propiedad modelo', () => {
        const resultado = generarFichaArmadura('Mark 85',90);
        console.log(resultado);
        expect(resultado).toHaveProperty('modelo')

    });

    test('Comprueba los sitemas por valores de las propiedades', () => {
        const resultado = generarFichaArmadura('Mark 85',90);
        console.log(resultado);
        expect(resultado).toMatchObject(
            {
                estado: 'OPERATIVA',
                sistemas:{
                    vuelo:true
                }
            }
        )

    });

});
