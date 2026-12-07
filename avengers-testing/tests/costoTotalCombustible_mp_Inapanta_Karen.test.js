const {costoTotalCombustible}
    = require('../src/costoTotalCombustible_mp_Inapanta_Karen');

test('costoTotalCombustible aeropuerto eventual', () => {
    const resultado = costoTotalCombustible(100, 5, 0.15);
    expect(resultado).toBe(575);
});

test('costoTotalCombustible aeropuerto urgente', () => {
    const resultado = costoTotalCombustible(200, 2, 0.15);
    expect(resultado).toBe(460);
});