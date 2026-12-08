const { calcularProduccionEnergetica } = require('../../../src/matchers/04_numericos/calcularPoderMijolnir');
const { calcularPoderMjolnir } =
  require('../../../src/matchers/04_numericos/calcularPoderMjolnir');
describe('Prueba de mayor del Poder de Mjolnir', () => {

  test('Prueba mayor que', () => {
    const resultado = calcularPoderMjolnir(
      100,4,true);
    expect(resultado).toBeGreaterThan(200);
    expect(resultado).toBeGreaterThanOrEqual(200);
  });

  test('Prueba mayor que', () => {
    const resultado = calcularPoderMjolnir(
      20,4,true);
    expect(resultado).toBeLessThan(1000);
    expect(resultado).toBeLessThanOrEqual(1000);
  });
});

describe('produccion energetica', () =>{
    test ('cercano', () =>{
        const resultado = calcularProduccionEnergetica(
            0.1,0.2,0.3);
        expect(resultado).toBeCloseTo(0.6,5);
    });
});
describe('Producción energética', () => {
    test('Cercano ', () => {
      const resultado = calcularProduccionEnergetica(
        0.1,0.2,0.3);
      expect(resultado).toBeCloseTo(0.6,5);
    });
  });

  describe('Procesar Lectura Energética', () => {
    test('Recibir Número ', () => {
      const resultado = procesarLecturaEnergetica(
        "20.5");
      expect(resultado).toBe(20.5);
    });
    test('Recibir NaN ', () => {
      const resultado = procesarLecturaEnergetica(
        "ERROR SENSOR");
      expect(resultado).toBeNaN();
    });
});