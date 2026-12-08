const {registarMisiones} = require('../../../src/marchers/toStricEquial/registrarMisiones');
describe ('Registro de misiones', () => {
    test('Se registra una nueva mision con los datos proporcionados', () => {
        const nombre = 'Mision 1';
        const dificultad = 'Alta';
        const recompensa = 1000;