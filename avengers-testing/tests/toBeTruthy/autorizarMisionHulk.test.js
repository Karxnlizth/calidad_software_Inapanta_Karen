const { autorizarMisionHulk } =
    require('../../src/matchers/toBeTruthy/autorizarMisionHulk');
describe('Autorización de misión de Hulk', () => {

    test('Autoriza la misión si Hulk tiene suficiente energía y control emocional', () => {
        const energia = 60;
        const controlEmocional = 60;
        const lesionado = false;
        const resultado = autorizarMisionHulk(
            energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();
    });
});