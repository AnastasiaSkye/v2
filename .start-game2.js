// ==UserScript==
// @name         start-game2
// @namespace    http://tampermonkey.net/
// @version      2025-12-19
// @description  try to take over the world!
// @author       You
// @match        https://www.pokemonologia.com/play
// @icon         https://www.google.com/s2/favicons?sz=64&domain=pokemonologia.com
// @grant        none
// @run-at       document-end
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v2/master/utils.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v2/master/constants.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v2/master/common.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v2/master/clan.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v2/master/battle.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v2/master/nursery.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v2/master/take-pokemon.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v2/master/transfer.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v2/master/garden.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v2/master/fair.js
// ==/UserScript==

(function() {
    const locations = [
        'Покецентр',
        'Алабастия',
        'Виридиан',
        'Пьютер',
        'Церулин',
        'Вермилион',
        'Лавендер',
        'Целадон',
        'Фуксия',
        'Нью-Барк',
        'Оливин',
        'Блэкторн',
        //'Ярмарочная площадка'
    ];

    const COMMON_POKEMON_LIST = [
        'Пикачу', 'Клефэйри', /*'Вульпикс', */'Абра', 'Слоупок', 'Гастли', 'Тангела', 'Иви', 'Глайгер', 'Снизл',
        'Трапинч', 'Банири', 'Коттони', 'Фомантис', 'Эплин',
    ];
    const OLD_POKEMON_LIST = ['Мэджикарп'];
    const IVENT_POKEMON_LIST = [];


    const start = async () => {
        await waitLoading();

        refactorStyle();

        replaceAva();

        getClanQuest();

        handleMessage();

        getFind();

        createHeaderButtons({
            buttons: [
                { label: 'Сад', onClick: () => makeGarden('очень сладкое + очень горькое + очень сухое') },
                { label: 'Перенести', onClick: () => transfer() },
                { label: 'Сортировка', onClick: () => createCheckWindow({
                        pokemonList: [...COMMON_POKEMON_LIST, ...IVENT_POKEMON_LIST],
                        rareGirlsPokemonList: RARE_GIRLS_POKEMON_LIST,
                        rareBoysPokemonList: RARE_BOYS_POKEMON_LIST,
                        fairPokemonList: FAIR_POKEMON_LIST,
                    }) },
                { label: 'Спарить', onClick: () => createGetPairWindow({
                        pokemonList: [...COMMON_POKEMON_LIST, ...OLD_POKEMON_LIST, 'Бульбазавр', 'Чикорита', 'Трико', 'Фриллиш', 'Сквиртл', 'Тотодайл', 'Попплио'],
                        rareGirlsPokemonList: RARE_GIRLS_POKEMON_LIST,
                        rareBoysPokemonList: RARE_BOYS_POKEMON_LIST,
                        rarePokemonList: [...RARE_POKEMON_LIST, ...STARTER_POKEMON_LIST],
                        fairPokemonList: FAIR_POKEMON_LIST,
                        allowedShiny: true,
                        isMakeEggs: true,
                    }) },
                { label: 'Фарм', onClick: () => goActionsKJ() },
                { label: 'Локация', onClick: () => createWindow({
                        buttons: locations.map(loc => ({
                            label: loc,
                            onClick: () => goTo(loc, true),
                        }))
                    }) },
                { label: 'Автобой', onClick: () => createBattleWindow({
                        breakLvl: 85,
                        upToLvlPokemon: 'Лайрон',
                        evolvePokemon: 'Клеффа',
                        ultraBallPokemonList: ['Иви'],
                        rarePokemonList: [...RARE_POKEMON_LIST],
                        rareGirlPokemonList: STARTER_POKEMON_LIST,
                        catchPokemonList: [...COMMON_POKEMON_LIST, ...IVENT_POKEMON_LIST, ...QUEST_POKEMON_LIST, ...ESCAPED_POKEMON_LIST],
                        fairPokemonList: FAIR_POKEMON_LIST,
                        falseAttackPokemon: 'Смиргл',
                        hypnosisPokemon: 'Смиргл',
                        toxicPokemon: 'Ноктарион',
                        pickUpPokemon: 'Ноктарион',
                        isWithAction: true
                    }) },
                { label: '2', onClick: () => takePokemons(['Кража', 'Фарм', 'Смиргл', 'Ноктарион']) },
                { label: '1', onClick: () => takePokemons(['Веста', 'Ноктарион', 'Астерион', 'Фаэлия', 'Сбор', 'Титания']) },
            ]
        })
    }

    start();
})();