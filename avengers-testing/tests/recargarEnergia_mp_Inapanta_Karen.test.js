const { recargarEnergiaHangarAeropuerto } = require("../src/recargarEnergia_mp_Inapanta_Karen");

test('Recargar energia hangar aeropuerto restante 1', () => {
    const resultado = recargarEnergiaHangarAeropuerto(50, 25);
    expect(resultado).toBe(75);
});

test('Recargar energia hangar aeropuerto restante 2', () => {
    const resultado = recargarEnergiaHangarAeropuerto(40, 20);
    expect(resultado).toBe(60);
});