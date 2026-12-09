function obtenerHeroesDisponibles(
    heroes){
        return heroes.filter(heroes =>
            heroes.energia>= 50 && !heroes.ocupado
        ).map(heroe=>heroe.nombre);

}
mmodule.exports = {
    obtenerHeroesDisponibles,
};