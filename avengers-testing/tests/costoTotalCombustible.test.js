const { costoTotalCombustible } = require('../src/costoTotalCombustible');

test('costoTotalCombustible', () => {
  const resultado = costoTotalCombustible(100, 50, 10);
  expect(resultado).toBe(5500);
});