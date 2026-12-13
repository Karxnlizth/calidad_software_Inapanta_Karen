const { autorizarDespegueVuelo } = require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica_mp_Inapanta_Karen');

describe('Autorización de despegue de vuelo - Airport', () => {
  test('Esperar negativa de autorización cuando el combustible o la señal de radar no alcanzan el mínimo', () => {
    const combustible = 85;
    const señalRadar = 55;

    const resultado = autorizarDespegueVuelo(combustible, señalRadar);
    expect(resultado).toBeFalsy();
  });
});