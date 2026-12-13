function obtenerHeroesDisponibles(
    heroes){
        return heroes.filter(heroe=>
            heroe.energia && !heroe.ocupado
        ).map(heroe=>heroe.nombre);
    }

function obtenerObjetosHeroesDisponibles(
        heroes){
            return heroes.filter(heroe =>
                heroe.energia >= 50 && !heroe.ocupado
            );
        }

    module.exports = {
        obtenerHeroesDisponibles,
        obtenerObjetosHeroesDisponibles
    }