const {costoTotalCombustible}
    = require('../src/costoTotalCombustible');

test('costoTotalCombustible eventual', () => {
    const resultado = costoTotalCombustible(100, 5, 0.15);
    expect(resultado).toBe(575);
});

test('costoTotalCombustible urgente', () => {
    const resultado = costoTotalCombustible(200, 2, 0.15);
    expect(resultado).toBe(460);
});