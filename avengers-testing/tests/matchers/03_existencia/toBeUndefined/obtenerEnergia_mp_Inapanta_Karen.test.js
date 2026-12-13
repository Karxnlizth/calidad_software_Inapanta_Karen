const { obtenerCombustibleVuelo } = require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEnergia_mp_Inapanta_Karen');

describe('Consulta de combustible por código de vuelo', () => {
  test('Buscar un vuelo inexistente y devolver combustible undefined', () => {
    const vuelos = [
      { codigoVuelo: 'AV-410', aeronave: 'Boeing 737', combustible: 88 },
      { codigoVuelo: 'AV-520', aeronave: 'Airbus A320', combustible: 74 },
      { codigoVuelo: 'AV-630', aeronave: 'Embraer 190', combustible: 92 },
    ];
    const vueloBuscar = 'AV-999';

    const resultado = obtenerCombustibleVuelo(vuelos, vueloBuscar);
    expect(resultado).toBeUndefined();
  });

  test('Buscar un vuelo registrado y devolver combustible definido', () => {
    const vuelos = [
      { codigoVuelo: 'AV-410', aeronave: 'Boeing 737', combustible: 88 },
      { codigoVuelo: 'AV-520', aeronave: 'Airbus A320', combustible: 74 },
      { codigoVuelo: 'AV-630', aeronave: 'Embraer 190', combustible: 92 },
    ];
    const vueloBuscar = 'AV-410';

    const resultado = obtenerCombustibleVuelo(vuelos, vueloBuscar);
    expect(resultado).toBeDefined();
  });
});