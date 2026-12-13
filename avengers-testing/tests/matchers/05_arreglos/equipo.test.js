const { obtenerHeroesDisponibles , obtenerObjetosHeroesDisponibles} =
    require('../../../src/matchers/05_arreglos/equipo');
describe('Prueba de obtener heroes disponibles', () => {

    test('Incluye Thor entre los heroes disponibles', () => {
        const heroes = [
            { nombre: 'Thor', energia : 90, ocupado:false},
            { nombre: 'Hulk', energia : 80, ocupado:true},
            { nombre: 'Iron Man', energia : 70, ocupado:false},
        ]


        const resultado = obtenerHeroesDisponibles(heroes);
        console.log(resultado);
        expect(resultado).toContain('Thor')

    });

});


describe('Prueba de obtener heroes disponibles', () => {
    test('Determinar TAmaño del arreglos', () => {
        const heroes = [
            { nombre: 'Thor', energia : 90, ocupado:false},
            { nombre: 'Hulk', energia : 80, ocupado:true},
            { nombre: 'Iron Man', energia : 70, ocupado:false},
        ]

        const resultado = obtenerObjetosHeroesDisponibles(heroes);
        console.log(resultado);
        expect(resultado).toContainEqual(
        { nombre: 'Thor', energia : 90, ocupado:false}    
        )

    });
    
    test('Determinar TAmaño del arreglos', () => {
        const heroes = [
            { nombre: 'Thor', energia : 90, ocupado:false},
            { nombre: 'Hulk', energia : 80, ocupado:true},
            { nombre: 'Iron Man', energia : 70, ocupado:false},
        ]

        const resultado = obtenerObjetosHeroesDisponibles(heroes);
        console.log(resultado);
        expect(resultado).toHaveLength(2);

    });   
});