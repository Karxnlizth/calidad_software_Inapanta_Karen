const { calcularEdadAeropuerto } 
    = require('../src/edad_mp_Inapanta_Karen');

test('Testiar Calcular edad piloto aeropuerto', () => {
    const resultado = calcularEdadAeropuerto(2026, 1975);
    expect(resultado).toBe(51);
});