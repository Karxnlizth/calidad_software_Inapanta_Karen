const {
  obtenerTripulantesDisponibles,
  obtenerObjetosTripulantesDisponibles,
} = require('../../../src/matchers/05_arreglos/equipo_mp_Inapanta_Karen');

describe('Prueba de obtener tripulantes disponibles - Airport', () => {
  test('Incluye Capitana Vega entre los tripulantes disponibles', () => {
    const tripulantes = [
      { nombre: 'Capitana Vega', combustible: 92, enVuelo: false },
      { nombre: 'Piloto Morales', combustible: 84, enVuelo: true },
      { nombre: 'Copiloto Rivas', combustible: 76, enVuelo: false },
    ];

    const resultado = obtenerTripulantesDisponibles(tripulantes);
    console.log(resultado);
    expect(resultado).toContain('Capitana Vega');
  });
});

describe('Prueba de objetos y cantidad de tripulantes disponibles - Airport', () => {
  test('Verifica que el objeto de tripulante disponible esté incluido', () => {
    const tripulantes = [
      { nombre: 'Capitana Vega', combustible: 92, enVuelo: false },
      { nombre: 'Piloto Morales', combustible: 84, enVuelo: true },
      { nombre: 'Copiloto Rivas', combustible: 76, enVuelo: false },
    ];

    const resultado = obtenerObjetosTripulantesDisponibles(tripulantes);
    console.log(resultado);
    expect(resultado).toContainEqual({
      nombre: 'Capitana Vega',
      combustible: 92,
      enVuelo: false,
    });
  });

  test('Determinar tamaño del arreglo de tripulantes disponibles', () => {
    const tripulantes = [
      { nombre: 'Capitana Vega', combustible: 92, enVuelo: false },
      { nombre: 'Piloto Morales', combustible: 84, enVuelo: true },
      { nombre: 'Copiloto Rivas', combustible: 76, enVuelo: false },
    ];

    const resultado = obtenerObjetosTripulantesDisponibles(tripulantes);
    console.log(resultado);
    expect(resultado).toHaveLength(2);
  });
});