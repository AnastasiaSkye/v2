const createPokemonGroups = () =>
    Object.fromEntries(LETTERS.map(letter => [letter, []]));

/**
 * Вычисляет совместимость между минимальными и максимальными генами пары
 */
const getRangeCompatibility = (minA, maxA, minB, maxB) => {
    const baseScore = 0.5 - Math.abs(maxA - maxB) * 0.1;

    const isMinimumsClose = Math.abs(minA - minB) <= 2;
    const isMaximumsClose = Math.abs(maxA - maxB) <= 2;
    const inRange = (minB > minA && minB < maxA) || (minA > minB && minA < maxB)

    return isMinimumsClose || isMaximumsClose || inRange ? baseScore : 0;
};

const getPokemonMinGen = ({rareGen, commonGen, name, rarePokemonList, rareGirlsPokemonList, rareBoysPokemonList}) => {
    if (isPokemonInList(name, rarePokemonList)) {
        return {girlMinGen: rareGen, boyMinGen: rareGen};
    }

    const girlMinGen = rareGirlsPokemonList.includes(name) ? rareGen : commonGen;
    const boyMinGen = rareBoysPokemonList.includes(name) ? rareGen : commonGen;

    return {girlMinGen, boyMinGen};
}

const hasIntersection = (a, b) => {
    const setB = new Set(b);
    return a.some(item => setB.has(item));
};

/**
 * Вычисляет оптимальная ли пара покемонов с данными генами
 * @param {Object} pokemonA — Объект содержащий информацию о гене покемона.
 * @param {Object} pokemonB — Объект содержащий информацию о гене покемона.
 * @returns {number} Возвращает уровень совместимости.
 */
const isPair = (pokemonA, pokemonB) => {
    if (pokemonA.hasAllGenes || pokemonB.hasAllGenes || pokemonA.hasNoGenes || pokemonB.hasNoGenes) {
        return ((pokemonA.hasAllGenes && pokemonB.hasNoGenes) || (pokemonB.hasAllGenes && pokemonA.hasNoGenes)) ? 10 : 0;
    }

    if (hasIntersection(pokemonA.gens, pokemonB.gens)) {
        return 0;
    }

    const score = getRangeCompatibility(pokemonA.min, pokemonA.max, pokemonB.min, pokemonB.max);

    return score ? pokemonA.gens.length + pokemonB.gens.length + score : 0;
};

const getUnpairedAllGenesPokemon = async (name, girlMinGen, boyMinGen) => {
    const result = [];

    await openNursery();
    await searchInNursery({value: name});

    while (true) {
        const pokemonList = getPokemonListInNursery();

        for (const pokemon of pokemonList) {
            const letter = getLetterInNursery(pokemon);
            const gencode = getGencodeInNursery(pokemon);
            const { hasAllGenes } = getGencodeInfo(gencode, isGirl(pokemon) ? girlMinGen : boyMinGen);
            if (hasAllGenes && letter) {
                result.push(`${name}. ${gencode} ${letter}`);
            }
        }

        const currentGencode = getFirstGencode();
        if (!(await clickNext())) {
            break;
        }

        while (currentGencode === getFirstGencode()) {
            await clickNext();
        }
    }

    await clickButton('Закрыть');

    if (result.length !== 0) {
        console.log('Неспаренные', name, 'у которых все гены хорошие:');
        console.log(result.join('\n'));
    }
};

const getBreedingModal = () => (
    getElementByText('div.bg-bg-whitesmoke', 'Выберите двух своих покемонов')
)

const getBreedingButtons = () => (
    Array.from(getBreedingModal().querySelectorAll('ul button'))
)

const isUnpairedForBreeding = (pokemon) => (
    !pokemon.disabled && pokemon.className.includes('border-border-default')
)

const getLetterInBreedingModal = (pokemon) => (
    pokemon.querySelector('span[title="Группа симпатии"]').textContent
)

const breedingPokemon = async (index) => {
    console.log('breedingPokemon', index)
    getTeam()[index].click();
    await waitForVisible('.animate-slide-up-fade');
    await clickPokemonInfoMenu(PokemonInfoMenu.BREEDING);
    while (!getBreedingModal()) {
        await sleep(SHORT_DELAY);
    }
    await closePokemonInfo();
    const pokemonButtons = getBreedingButtons();
    const letter = getLetterInBreedingModal(pokemonButtons[index]);
    const unpaired = pokemonButtons.findIndex(el =>
        isUnpairedForBreeding(el) && getLetterInBreedingModal(el) === letter
    );
    pokemonButtons[unpaired].click();

    await clickButton('Развести');
    await sleep(SHORT_DELAY);

    return [index, unpaired];
}

const makeEggs = async (count) => {
    const enabled = [0, 1, 2, 3, 4, 5].filter(el => el < count * 2)
    const used = [];
    for (let i = 0; i < count; i++) {
        used.push(...(await breedingPokemon(enabled.find(el => !used.includes(el)))));
    }
}

const setTeam = async (name) => {
    await clickButton( 'Без команды');
    await clickButton(name);
}

const clean = async (girlMinGen, boyMinGen, name) => {
    const empty = getEmptySlotsCount();
    let good = 0;
    for (let i = 0; i < POKEMON_SLOTS - empty; i++) {
        if (getTeam().length === 1) {
            await openNursery();
            await takeFromNursery({
                name
            });
            await clickButton('Закрыть');
        }
        getTeam()[good].click();
        await waitForVisible('.animate-slide-up-fade');
        const gencode = getGencodeInTeam();
        const { hasAllGenes } = getGencodeInfo(gencode, isGirl() ? girlMinGen : boyMinGen);
        if (hasAllGenes) {
            good++;
            await setTeam('Спаренные');
            await closePokemonInfo();
        } else if (isShinyInTeam()) {
            good++;
            await closePokemonInfo();
        } else if (!document.querySelector('.animate-slide-up-fade .mb-2 > div span.font-bold').textContent.includes('(+')) {
            console.log('Найден не спаренный покемон')
            good++;
            await closePokemonInfo();
        } else {
            await throwAway();
        }
    }
    return good;
}

/**
 * Добавляет в pokemonGroupsByGender информацию о покемонах
 * @param {string} name Имя покемона
 * @param {number} girlMinGen Минимальный ген для девочек.
 * @param {number} boyMinGen Минимальный ген для мальчиков.
 * @param {boolean} allowedShiny Признак того будут ли использоваться шайни при разведении
 */
const addPokemonToGroups = async (name, girlMinGen, boyMinGen, allowedShiny) => {
    const pokemonGroupsByGender = {
        [Sex.BOY]: createPokemonGroups(),
        [Sex.GIRL]: createPokemonGroups(),
    };

    let pokemonId = 0;

    await openNursery();

    const filters = await searchInNursery({
        value:name,
        allowedShiny
    });

    while (true) {
        const pokemonList = getPokemonListInNursery();
        for (let pokemon of pokemonList) {
            const letter = getLetterInNursery(pokemon);

            if (!letter) {
                continue;
            }

            const sex = getSex(pokemon);
            const gencode = getGencodeInNursery(pokemon);
            const gencodeInfo = getGencodeInfo(gencode, isGirl(pokemon) ? girlMinGen : boyMinGen);

            pokemonGroupsByGender[sex][letter].push({
                id: pokemonId++,
                gencode,
                name,
                ...gencodeInfo,
            });
        }

        const currentGencode = getFirstGencode();
        if (!(await clickNext())) {
            break;
        }

        while (currentGencode === getFirstGencode()) {
            await clickNext();
        }
    }

    await clearFilters(filters);
    await clickButton('Закрыть');

    return pokemonGroupsByGender;
};

/**
 * Формирует список пар покемонов
 * @param {Record<string, Object[]>} girlGroups — Объект содержащий массивы информации о девочках, сгруппированные по буквам.
 * @param {Record<string, Object[]>} boyGroups — Объект содержащий массивы информации о мальчиках, сгруппированные по буквам.
 * @returns {{ girl: Object, boy: Object, letter: string, len: number }[]}
 * Возвращает массив с информацией о паре покемонов.
 */
const getPairs = (girlGroups, boyGroups) => {
    const pairs = [];

    for (const letter of LETTERS) {
        for (const girl of girlGroups[letter]) {
            for (const boy of boyGroups[letter]) {
                const len = isPair(girl, boy);

                if (len >= 2) {
                    pairs.push({
                        girl,
                        boy,
                        letter,
                        len
                    });
                }
            }
        }
    }

    return pairs;
};

const getResultGencode = (gencode1, gencode2) => {
    let result = '';

    const values1 = gencode1.split(/[A-Z]/).filter(Boolean);
    const values2 = gencode2.split(/[A-Z]/).filter(Boolean);
    for (let i = 0; i < values1.length; i++) {
        const current1 = Number(values1[i]);
        const current2 = Number(values2[i]);
        const max = Math.max(current1, current2);

        result += GENES[i] + max;
    }

    return result;
}

/**
 * Формирует список подходящих пар из групп девушек и юношей,
 * сгруппированных по буквам.
 * @param {{ girl: Object, boy: Object, letter: string, len: number }[]} pairs — группы девочек, сгруппированные по буквам.
 * @returns {{ girl: Object, boy: Object, letter: string, len: number }[][]}
 * Массив подходящих пар с информацией о девушке, юноше, букве и длине пары.
 */
const getPairPlan = (pairs) => {
    const usedPokemon = new Set();
    const plan = [];

    while (true) {
        const usedLetters = new Set();
        const cycle = [];

        for (const pair of pairs) {
            if (
                usedLetters.has(pair.letter) ||
                usedPokemon.has(pair.girl.id) ||
                usedPokemon.has(pair.boy.id)
            ) {
                continue;
            }

            cycle.push(pair);
            const result = getResultGencode(pair.girl.gencode, pair.boy.gencode);
            console.log(`girl ${pair.girl.gencode} boy ${pair.boy.gencode} ${pair.letter} result ${result}`,);

            usedLetters.add(pair.letter);
            usedPokemon.add(pair.girl.id);
            usedPokemon.add(pair.boy.id);

            if (cycle.length >= MAX_PAIRS) {
                break;
            }
        }

        if (!cycle.length) {
            break;
        }

        plan.push(cycle);
    }

    return plan;
};

const getPair = async (name, girlMinGen, boyMinGen, allowedShiny, isMakeEggs) => {
    if (isMakeEggs && getTeam().length !== 1) {
        console.error('Нужно оставить только одного покемона в команде');
        return;
    }

    const pokemonGroupsByGender = await addPokemonToGroups(name, girlMinGen, boyMinGen, allowedShiny)

    const pairs = getPairs(pokemonGroupsByGender[Sex.GIRL], pokemonGroupsByGender[Sex.BOY])
        .sort((a, b) => b.len - a.len);

    const pairPlan = getPairPlan(pairs);

    if (!isMakeEggs) {
        return;
    }

    const oldPokemonName = getNameInTeam(getTeam()[0]);

    let pairCount = 0;

    for (const pairs of pairPlan) {
        let teamLength = getTeam().length;

        for (const pair of pairs) {
            await openNursery();
            const count1 = await takeFromNursery({
                gencode: pair.girl.gencode,
                number: pair.girl.name,
                sex: Sex.GIRL,
                letter: pair.letter,
                allowedShiny
            });

            const count2 = await takeFromNursery({
                gencode: pair.boy.gencode,
                number: pair.boy.name,
                sex: Sex.BOY,
                letter: pair.letter,
                allowedShiny
            });
            await clickButton('Закрыть');

            pairCount++;

            if (teamLength) {
                await putInNurseryByName(oldPokemonName);
                await sleep(LONG_DELAY);

                teamLength = 0;
            }
        }

        await makeEggs(pairs.length);

        const good = await clean(girlMinGen, boyMinGen, oldPokemonName);

        for (let i = 1; i <= good; i++) {
            if (i === good) {
                await openNursery();
                await takeFromNursery({
                    name: oldPokemonName
                });
                await clickButton('Закрыть');
            }

            await putInNurseryFirst();
            await sleep(LONG_DELAY);
        }
    }

    return pairCount;
}

/**
 * !Перед началом работы программы нужно оставить только одного покемона в команде, он быть старше спариваемые
 * !Во время запуска проверки необходимо быть в покецентре
 * Создает окно с кнопками запускающими спаривание покемонов из питомника
 * @param {number} rareGen Минимальный ген для редких покемонов
 * @param {number} commonGen Минимальный ген для стандартных покемонов
 * @param {number} fairGen Минимальный ген для покемонов оставшихся после ярмарки
 * @param {string[]} pokemonList Список покемонов
 * @param {string[]} rareGirlsPokemonList Список покемонов у которых меньше девочек
 * @param {string[]} rareBoysPokemonList Список покемонов у которых меньше мальчиков
 * @param {string[]} rarePokemonList Список редких покемонов
 * @param {string[]} fairPokemonList Список покемонов ярмарки, которые будут спариваться в режиме Ярмарка
 * @param {boolean} allowedShiny Признак того будут ли использоваться шайни при разведении
 * @param {boolean} isMakeEggs Разрешает спаривать вычисленные пары
 */
const createGetPairWindow = ({rareGen = 26, commonGen = 28, fairGen = 30, pokemonList = [], rareGirlsPokemonList = [], rareBoysPokemonList = [], fairPokemonList = [], rarePokemonList = [], allowedShiny, isMakeEggs = true }) => {
    createWindow({
        buttons: [
            ...pokemonList.filter(el => el !== 'Дитто').map((name) => ({
                label: name,
                onClick: async () => {
                    const  { girlMinGen, boyMinGen } = getPokemonMinGen({ rareGen, commonGen, name, rarePokemonList, rareGirlsPokemonList, rareBoysPokemonList });

                    const pairCount = await getPair(name, girlMinGen, boyMinGen, allowedShiny, isMakeEggs);
                    console.log(name, pairCount)
                },
            })),
            {
                label: 'Ярмарка',
                onClick: async () => {
                    for (let name of fairPokemonList) {
                        await getPair(name, fairGen, fairGen, allowedShiny, isMakeEggs);
                    }
                },
            },
            {
                label: 'Получить неспаренные',
                onClick: async () => {
                    for (let name of pokemonList) {
                        const  { girlMinGen, boyMinGen } = getPokemonMinGen({ rareGen, commonGen, name, rarePokemonList, rareGirlsPokemonList, rareBoysPokemonList });

                        await getUnpairedAllGenesPokemon(name, girlMinGen, boyMinGen);
                    }
                },
            },
        ]
    })
}

// const check = async ({name, isGood, minLvl, girlMaxGen, boyMaxGen}) => {
//     let stop = false;
//     const empty = getEmptySlotsCount();
//     while (!stop) {
//         await openNursery();
//         let count = await takeFromNursery({
//             quantity: empty,
//             number: name,
//             minLvl,
//             girlMaxGen,
//             boyMaxGen
//         });
//         await clickButton('Закрыть');
//
//         if (!count || count < empty) {
//             stop = true;
//         }
//
//         count = empty - getEmptySlotsCount();
//
//         let good = 0;
//
//         for (let i = 0; i < count; i++) {
//             getTeam()[POKEMON_SLOTS - empty + good].click();
//             await waitForVisible('.animate-slide-up-fade');
//             good += Number(await isGood());
//         }
//
//         await putInNursery(good);
//     }
// }

const clearInNursery = async ({name, minLvl, girlMaxGen, boyMaxGen}) => {
    await openNursery();
    const filters = await searchInNursery({
        value: name,
        minLvl,
    })

    while (true) {
        let pokemonList = getPokemonListInNursery();
        let i = 0;
        while (i < pokemonList.length) {
            const el = pokemonList[i];
            const { hasNoGenes } = getGencodeInfo(getGencodeInNursery(el), isGirl(el) ? girlMaxGen : boyMaxGen)
            if (hasNoGenes) {
                el.click();
                while (isTextContentIncludes('Выберите покемона, чтобы посмотреть подробности')) {
                    await sleep(SHORT_DELAY);
                }
                await clickButton('Отпустить');
                while (!isTextContentIncludes('30 дней его можно будет вернуть')) {
                    await sleep(SHORT_DELAY);
                }
                await sleep(SHORT_DELAY);
                document.querySelector('button.bg-content-alert').click();
                while (!isTextContentIncludes('Выберите покемона, чтобы посмотреть подробности')) {
                    await sleep(SHORT_DELAY);
                }
                await sleep(LONG_DELAY);
                pokemonList = getPokemonListInNursery();
            } else {
                i++;
            }
        }

        const currentGencode = getFirstGencode();
        if (!(await clickNext())) {
            break;
        }

        while (currentGencode === getFirstGencode()) {
            await clickNext();
        }
    }

    await clearFilters(filters);
    await clickButton('Закрыть');
}

/**
 * !Все покемоны которые остаются в команде во время работы программы должны быть старше чем проверяемые
 * !Во время запуска проверки необходимо быть в покецентре
 * Создает окно с кнопками запускающими сортировку покемонов в питомнике
 * @param {number} rareGen Минимальный ген для редких покемонов
 * @param {number} commonGen Минимальный ген для стандартных покемонов
 * @param {number} fairGen Минимальный ген для покемонов оставшихся после ярмарки
 * @param {string[]} pokemonList Список покемонов сортируются в режиме Стандарт
 * @param {string[]} rareGirlsPokemonList Список покемонов у которых меньше девочек
 * @param {string[]} rareBoysPokemonList Список покемонов у которых меньше мальчиков
 * @param {string[]} rarePokemonList Список редких покемонов
 * @param {string[]} fairPokemonList Список покемонов сортируются в режиме Ярмарка
 */
const createCheckWindow = ({ rareGen = 26, commonGen = 28, fairGen = 30, pokemonList = [], rareGirlsPokemonList = [], rareBoysPokemonList = [], rarePokemonList = [], fairPokemonList = [] }) => {
    createWindow({
        buttons: [
            ...pokemonList.map((name) => ({
                label: name,
                onClick: () => {
                    console.log(name);
                    const { girlMinGen, boyMinGen } = getPokemonMinGen({ rareGen, commonGen, name, rarePokemonList, rareGirlsPokemonList, rareBoysPokemonList });

                    clearInNursery({
                        name, girlMaxGen: girlMinGen, boyMaxGen: boyMinGen
                    });
                },
            })),
            {
                label: 'Ярмарка',
                onClick: async () => {
                    for (const name of fairPokemonList) {
                        console.log(name);
                        await clearInNursery({
                            name, girlMaxGen: fairGen, boyMaxGen: fairGen,
                        });
                    }
                },
            },
        ]
    })
}

// const SHINX = {
//     name: 'Шинкс',
//     minLvl: 15
// }
//
// const UNOWN = {
//     name: 'Анноун',
// }

// const checkSkitty = async () => {
//     const {name, attack, maxLvl} = SKITTY;
//     await check({
//         name, isGood: async () => {
//             if ((getLvlInTeam() <= maxLvl && haveNoStatusAttackInTeam()) || haveAttackInTeam(attack)) {
//                 await rename(SHOOTING_RANGE.name);
//                 return true;
//             } else {
//                 await throwAway();
//                 return false;
//             }
//         }
//     });
// }
//
// const checkBeedrill = async () => {
//     const {name, attack} = BEEDRILL;
//     await check({
//         name, isGood: async () => {
//             if (haveAttackInTeam(attack)) {
//                 await rename(SHOOTING_RANGE.name);
//                 return true;
//             } else {
//                 await throwAway();
//                 return false;
//             }
//         }
//     });
// }
//
// const checkShinx = async () => {
//     const {name, minLvl} = SHINX;
//     await check({
//         name, minLvl, isGood: async () => {
//             await throwAway();
//             return false;
//         }
//     });
// }
//
// const checkUnown = async () => {
//     const {name} = UNOWN;
//     await check({
//         name, isGood: async () => {
//             const newName = getAttackType(getAttacksInTeam()[0]);
//             await rename(newName);
//             return true;
//         }
//     });
// }
// {
//     label: SKITTY.name,
//     onClick: checkSkitty,
// },
// {
//     label: BEEDRILL.name,
//     onClick: checkBeedrill,
// },
// {
//     label: SHINX.name,
//     onClick: checkShinx,
// },
// {
//     label: UNOWN.name,
//     onClick: checkUnown,
// },

/*
const SHORT_DELAY = 200;
const LOADING_TEXT = [
    'Нет связи с игровым миром',
    'Соединение игровым сервером',
    'Ожидаем хода противника…'
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

const findElementByText = (selector, text, el = document) => {
    return Array.from(el.querySelectorAll(selector))
        .find(el => el.textContent.includes(text));
}

const waitForVisible = async (selector) => {
    while (!Boolean(document.querySelector(selector))) {
        await sleep(SHORT_DELAY);
    }
};

const waitForNotVisible = async (selector) => {
    while (Boolean(document.querySelector(selector))) {
        await sleep(SHORT_DELAY);
    }
};

const isNurseryLoading = () => {
    document.querySelector('ul.grid.p-2')?.className.includes('opacity-50')
}

const waitLoading = async () => {
    await sleep(SHORT_DELAY);
    while (LOADING_TEXT.some(el => isTextContentIncludes(el)) || isNurseryLoading()) {
        await sleep(SHORT_DELAY);
    }
}

const getButton = (name) => (
    getElementByText('button', name)
)

const clickButton = async (name) => {
    while (!getButton(name) || getButton(name).disabled) {
        await sleep(SHORT_DELAY);
    }
    getButton(name).click();
    console.log('clickButton', name);
}

const clickAriaLabel = async (name) => {
    await waitForVisible(`button[aria-label="${name}"]`);
    document.querySelector(`button[aria-label="${name}"]`).click();
    await waitLoading();
}

const getTeam = () => (
    Array.from(document.querySelectorAll('.absolute.z-20.flex-col.gap-1 button'))
)

const clickPokemonInfoMenu = async (text) => {
    await clickAriaLabel('Действия с покемоном');
    await clickButton(text);
    await sleep(SHORT_DELAY);
}

const throwAway = async () => {
    await clickPokemonInfoMenu(PokemonInfoMenu.THROW_AWAY);
    await clickButton(PokemonInfoMenu.THROW_AWAY)
}

const clean = async () => {
    for (let i = 0; i < 6; i++) {
        getTeam()[0].click();
        await waitForVisible('.animate-slide-up-fade');
        await throwAway();
    }
}
*/