const { recargarEnergia } = require("../src/recargarEnergia");

test('Recargar energia restante 1', () => {
    const resultado = recargarEnergia(50, 25);
    expect(resultado).toBe(75);
});

test('Recargar energia restante 2', () => {
    const resultado = recargarEnergia(40, 20);
    expect(resultado).toBe(60);
});