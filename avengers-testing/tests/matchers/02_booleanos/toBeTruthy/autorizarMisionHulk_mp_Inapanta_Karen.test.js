const { autorizarDespegueAeropuerto } = require('../../../../src/matchers/02_booleanos/toBeTruthy/autorizarMisionHulk_mp_Inapanta_Karen');
describe('Autorización de despegue en aeropuerto', () => {

    test('Autoriza el despegue si la aeronave tiene suficiente energía y control en cabina', () => {
        const energia = 60;
        const controlEmocional = 60;
        const lesionado = false;
        const resultado = autorizarDespegueAeropuerto(
            energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();
    });
});