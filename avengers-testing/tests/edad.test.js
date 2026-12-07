const { calcularEdad } 
    = require('../src/edad');

test('Testiar Calcular edad', () => {
    const resultado = calcularEdad(2026, 1975);
    expect(resultado).toBe(51);
});