const {calcularEnergiaRadarAeropuerto}
    = require('../src/energia_mp_Inapanta_Karen');
test('calcularEnergiaRadarAeropuerto',() => {
    const resultado =
        calcularEnergiaRadarAeropuerto(100, 5, 10);
    expect(resultado).toBe(50);

});

test('Calcula la energia de un vuelo comercial normal',()=> {
    const resultado =calcularEnergiaRadarAeropuerto(100, 3, 15);
    expect(resultado).toBe(55);
});

test('Calcula la energia de un vuelo de aproximacion en pista',()=> {
    const resultado =calcularEnergiaRadarAeropuerto(80, 2, 10);
    expect(resultado).toBe(60);
});