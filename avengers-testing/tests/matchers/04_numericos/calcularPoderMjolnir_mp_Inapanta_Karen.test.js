const {
  calcularEmpujeVuelo,
  calcularCargaCombustible,
  procesarLecturaAltitud,
} = require('../../../src/matchers/04_numericos/calcularPoderMjolnir_mp_Inapanta_Karen');

describe('Pruebas de empuje de aeronave - Airport', () => {
  test('Empuje mayor y mayor o igual al umbral de despegue', () => {
    const resultado = calcularEmpujeVuelo(150, 5, true);
    expect(resultado).toBeGreaterThan(250);
    expect(resultado).toBeGreaterThanOrEqual(250);
  });

  test('Empuje menor y menor o igual al límite seguro', () => {
    const resultado = calcularEmpujeVuelo(40, 3, true);
    expect(resultado).toBeLessThan(800);
    expect(resultado).toBeLessThanOrEqual(800);
  });
});

describe('Carga de combustible en ruta aérea - Airport', () => {
  test('Suma decimal cercana al valor esperado', () => {
    const resultado = calcularCargaCombustible(0.15, 0.25, 0.35);
    expect(resultado).toBeCloseTo(0.75, 5);
  });
});

describe('Procesar lectura de altitud en cabina - Airport', () => {
  test('Recibir número válido desde telemetría', () => {
    const resultado = procesarLecturaAltitud('35.8');
    expect(resultado).toBe(35.8);
  });

  test('Recibir NaN cuando el altímetro reporta fallo', () => {
    const resultado = procesarLecturaAltitud('FALLO ALTIMETRO');
    expect(resultado).toBeNaN();
  });
});