const {
  generarCodigoVuelo,
  transferirCombustible,
} = require('../../../src/matchers/07_string/codigos_mp_Inapanta_Karen');

describe('Prueba generar código de vuelo - Airport', () => {
  test('El código comienza con AIRPORT', () => {
    const resultado = generarCodigoVuelo('Internacional', 25);
    console.log(resultado);
    expect(resultado).toMatch(/^AIRPORT/);
  });
});

describe('Transferencia de combustible entre tanques - Airport', () => {
  test('Transfiere combustible correctamente', () => {
    const resultado = transferirCombustible(80, 40, 20);
    console.log(resultado);
    expect(resultado).toEqual({
      combustibleOrigen: 60,
      combustibleDestino: 60,
    });
  });

  test('Rechaza una transferencia menor o igual a cero', () => {
    expect(() => {
      transferirCombustible(20, 40, -30);
    }).toThrow('La cantidad debe ser mayor que cero');
  });

  test('Rechaza una transferencia de combustible insuficiente', () => {
    expect(() => {
      transferirCombustible(20, 40, 30);
    }).toThrow('Combustible insuficiente');
  });

  test('Impide superar la capacidad máxima', () => {
    expect(() => {
      transferirCombustible(80, 90, 20);
    }).toThrow('Capacidad maxima superada');
  });

  test('Comprueba el tipo de excepción', () => {
    expect(() => {
      transferirCombustible(80, 90, 20);
    }).toThrow(Error);
  });
});