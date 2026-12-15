const takePokemons = async (pokemon) => {
    await waitLoading();

    //await goToPokemonCenter();

    if (getTeam().length > 1) {
        await putInNursery(getTeam().length - 1);
    }

    const lastPokemonName = getNameInTeam(getTeam()[0]);

    await openNursery();
    await takeFromNursery({
        name: pokemon[0],
        allowedShiny: true
    });

    await putInNurseryByName(lastPokemonName);

    for (let i = 1; i < pokemon.length; i++) {
        await takeFromNursery({
            name: pokemon[i],
            allowedShiny: true
        });
    }
    await clickButton('Закрыть');

    await makePokemonMain(pokemon[0]);
}