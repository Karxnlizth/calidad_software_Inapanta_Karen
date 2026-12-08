const { autorizarCapitanAmerica } =
  require('../../../src/matchers/03_existencia/toBeNull/buscarArmadura');
describe('Prueba de buscar armadura', () => {

  test('buscar armadura que devuelva null', () => {
    const armadurasEvaluar = [
      {nombre: 'IroMan', modelo: 'X35', energia: 80},
      {nombre: 'Tohr', modelo: 'Z54', energia: 70},
      {nombre: 'LOky', modelo: 'X75', energia: 80},
    ];
    const modeloBuscar = 'X77';

    const resultado = buscarArmadura(
      armadurasEvaluar, modeloBuscar);
    expect(resultado).toBeNull();
  });
});