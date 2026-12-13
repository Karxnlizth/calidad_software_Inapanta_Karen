const { generarReportePistaAeropuerto } = require('../../../../src/matchers/01_igualdad/toEqual/generarReporteEscudo_mp_Inapanta_Karen');
describe('Generación de reporte de pista en aeropuerto', () => {

    test('Calculo el impacto absorbido y restante en aterrizaje', () => {
        const danioInicial = 100;
        const porcentajeAbsorcion = 50;
        const resultado = generarReportePistaAeropuerto(
            danioInicial, porcentajeAbsorcion);
        expect(resultado).toEqual({
            danioInicial,
            porcentajeAbsorcion,
            danioAbsorbido: 50,
            danioRestante: 50
        });
    });
});