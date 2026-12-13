const { autorizarCapitanAmerica } =
  require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica');
    describe('Autorización de misión de Capitan América', () => {

  test('Esperar Negativa de Autorización Capitan América', () => {
    const energia = 60;
    const escudo = 40;

    const resultado = autorizarCapitanAmerica(
      energia, escudo);
    expect(resultado).toBeFalsy();
  });
});