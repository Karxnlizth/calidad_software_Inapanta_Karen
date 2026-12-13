const { generarFichaAeronave } = require('../../../src/matchers/06_objetos/fichaArmadura_mp_Inapanta_Karen');

describe('Prueba generar ficha de aeronave - Airport', () => {
  test('Contiene la propiedad matricula', () => {
    const resultado = generarFichaAeronave('HC-AEP', 88);
    console.log(resultado);
    expect(resultado).toHaveProperty('matricula');
  });

  test('Comprueba los sistemas por valores de las propiedades', () => {
    const resultado = generarFichaAeronave('HC-AEP', 88);
    console.log(resultado);
    expect(resultado).toMatchObject({
      estado: 'LISTA_DESPEGUE',
      sistemas: {
        navegacion: true,
      },
    });
  });
});