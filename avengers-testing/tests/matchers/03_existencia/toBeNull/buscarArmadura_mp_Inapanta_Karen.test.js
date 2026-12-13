const { buscarAeronave } = require('../../../../src/matchers/03_existencia/toBeNull/buscarArmadura_mp_Inapanta_Karen');

describe('Prueba de búsqueda de aeronave en hangar', () => {
  test('buscar aeronave que no existe en el registro y devuelva null', () => {
    const aeronavesEvaluar = [
      { aeronave: 'Boeing 737', codigoVuelo: 'AP-101', combustible: 85 },
      { aeronave: 'Airbus A320', codigoVuelo: 'AP-204', combustible: 72 },
      { aeronave: 'Embraer 190', codigoVuelo: 'AP-309', combustible: 90 },
    ];
    const codigoBuscar = 'AP-999';

    const resultado = buscarAeronave(aeronavesEvaluar, codigoBuscar);
    expect(resultado).toBeNull();
  });
});