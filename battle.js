const LEVEL_EXCESS = 10;
const MAX_ATTACKS = 7;

const COMMON_TEXT = 'Стандарт';
const UP_TO_LEVEL_TEXT = 'До уровня';
const EVOLVE_TEXT = 'До эволюции';
const SHORT_TEXT = 'Короткий';
const STOP_TEXT = 'Остановить';

const IS_LOSE = 'Все ваши покемоны без сознания…';
const IS_CATCH = 'Покемон пойман!';
const IS_WIN = 'Победа!';
const IS_OPPONENT_RUN_AWAY = 'Покемон сбежал';
const IS_RUN_AWAY = 'Вы сбежали';

const IS_THIEF = 'отбирает';

const POKEBALL = 'Покебол';
const ULTRABALL = 'Ультрабол';
const TECHNOBALL = 'Технобол';

const TWIST = 'Покрутить';

let prevTime;
let sumTime = 0;
let countBattles = 0;
let countPokemons = {};

const countTime = () => {
    const currentTime = Date.now();

    if (prevTime) {
        sumTime += currentTime - prevTime;
    }
    countBattles++;

    console.log('Время:', sumTime / 60 / 1000, 'минут');
    console.log('Битвы:', countBattles);
    console.log('Покемон нападает каждые:', sumTime / countBattles / 1000, 'секунд');

    prevTime = currentTime;
};

const countPokemon = (opponentName) => {
    if (opponentName in countPokemons) {
        countPokemons[opponentName] += 1;
    } else {
        countPokemons[opponentName] = 1;
    }
    console.log(JSON.stringify(countPokemons, null, 2));
}

const getBattleTime = () => (
    document.querySelector('b.font-bold.tabular-nums.text-content-default')?.textContent ?? '—с'
)

const isCanAttack = () => (
    Boolean(getAvailableAttack())
)

const isBattleStart = () => (
    getBattleTime() !== '—с'
)

const isBattleGoingOn = () => (
    isBattleStart() && isCanAttack()
)

const isLoseFinally = () => (
    isTextContentIncludes(IS_LOSE)
)

const isLose = () => (
    isLoseFinally() || !Boolean(getStatBar())
)

const isCatch = () => (
    isTextContentIncludes(IS_CATCH)
)

const isWin = () => (
    isTextContentIncludes(IS_WIN) ||
    isTextContentIncludes(IS_OPPONENT_RUN_AWAY)
)

const getName = (isOpponent) => {
    const strong = getStatBar(isOpponent)?.querySelector('strong');
    const prefix = strong?.querySelector('.prefix')?.textContent ?? '';

    return strong?.textContent?.replace(prefix, '')?.split('  ')[0]
}

const getLvl = (isOpponent) => Number(
    getStatBar(isOpponent)?.querySelector('strong small')?.textContent
        .replace('ур.', '')
);

const isLVL = (lvl) => (getLvl() === lvl)

const getMaxHP = (isOpponent) => (
    Number(getStatBar(isOpponent)?.querySelector('.hptext')?.textContent
        .split('/')[1])
)

const getCurrentHP = (isOpponent) => (
    Number(getStatBar(isOpponent)?.querySelector('.hptext')?.textContent
        .split('/')[0])
)

const isOneHP = (isOpponent) => getCurrentHP(isOpponent) === 1;

const isHalfHP = (isOpponent) => getCurrentHP(isOpponent) <= (getMaxHP(isOpponent) / 2);

const isSleep = (isOpponent) => (
    getStatus(isOpponent).includes(Status.SLEEP)
)

const isPoison = (isOpponent) => (
    getStatus(isOpponent).includes(Status.POISON)
)

const isShiny = () => (
    Array.from(document.querySelectorAll('img'))
        .some(el => el.src.includes('animated/shiny') && !el.src.includes('animated/shiny/back'))
);

const getMessageBar = () => (
    document.querySelector('.messagebar.message')?.textContent ?? ''
)

let message = '';

const getMessages = async () => {
    let prevMessage = getMessageBar();
    message += prevMessage;
    while (true) {
        const currentMessage = getMessageBar();
        if (!currentMessage.includes(prevMessage)) {
            message += currentMessage;
        } else if (currentMessage.includes(prevMessage) && currentMessage.length > prevMessage.length)  {
            message = message.replace(prevMessage, currentMessage);
        }

        prevMessage = currentMessage;

        await sleep(100);
    }
}

const isThief = () => (
    message.includes(IS_THIEF)
)

const isMultiAttacks = () => (
    getStatBars().length > 2
)

const getNextPoisonDamage = (name) => {
    const damages = [];
    const parts =  document.querySelector('div.relative.z-10 .h-full').textContent .split('!');
    for (let i = 1; i < parts.length - 1; i++) {
        if (parts[i].includes(`${name} страдает от отравления`)) {
            const damage = parts[i + 1].match(new RegExp(`(\\d+) ОЗ`));
            damages.push(Number(damage[1]))
        }
    }

    if (damages.length < 2) {
        return;
    }

    return 2 * damages.at(-1) - damages.at(-2)
}

const isFailByPoisonOnNextRound = (opponentName) => {
    if (!isPoison(true)) {
        return false;
    }

    const currentHP = getCurrentHP(true);
    const nextPoisonDamage = getNextPoisonDamage(opponentName);

    return currentHP <= nextPoisonDamage;
}

const isAllAttackStatus = () => (
    getAttacks().every(attack => isCurrentAttackStatus(attack) || isAttackWithName(attack, FALSE_ATTACK))
);

const getAttackByName = (name) => {
    const attack = getAttacks().find(attack => isAttackWithName(attack, name));

    if (!attack) {
        console.log('Не найдена атака', name);
    }

    return attack;
}

const isAttackEnd = (name) => {
    const attack = getAttackByName(name);

    return Boolean( attack && isCurrentAttackEnd(attack));
}

const isAttackDisabled = (name) => {
    const attack = getAttackByName(name);

    return Boolean( attack && isCurrentAttackDisabled(attack));
}

const isNotEffectiveAttack = (attack) => {
    if (attack.textContent.includes('нет эффекта')) {
        return true;
    }

    const name = getAttackName(attack);
    const parts = message.split('!');

    for (let i = 0; i < parts.length - 1; i++) {
        if (parts[i].includes(`использует ${name}`) && parts[i + 1].includes('Нет эффекта')) {
            return true;
        }
    }
    return false;
}

const getAvailableAttacks = () => (
    getAttacks()
        .filter(attack =>
            !isCurrentAttackDisabled(attack) &&
            !isNotEffectiveAttack(attack))

);

const canUseAttack = (attack, selectedAttack) => {
    const isStatus = Boolean(isCurrentAttackStatus(attack));
    const isFalseAttack = isAttackWithName(attack, FALSE_ATTACK);
    const isSelected = isAttackWithName(attack, selectedAttack);

    return (
        (isSelected || !selectedAttack) &&
        (!isStatus || selectedAttack) &&
        (!isFalseAttack || selectedAttack)
    );
};

const useAttack = (attack, logName = '') => {
    attack.click();
    console.log('Атаковали', logName || getAttackName(attack));

    return true;
};

const tryAttack = (name) => {
    for (const attack of getAvailableAttacks()) {
        if (!canUseAttack(attack, name)) {
            continue;
        }

        return useAttack(attack, name);
    }

    console.log('Нет доступных атак', name);
    console.log(JSON.stringify(getAvailableAttacks().map(el => getAttackName(el))));

    return false;
};

const tryHeal = () => {
    const attackNames = getAvailableAttacks().map(el => getAttackName(el));
    const name = attackNames.find(name => HEAL_ATTACKS.includes(name));
    if (name) {
        return tryAttack(name);
    }

    return false;
};

const tryStatusAttack = () => {
    const attack = getAttacks().find(el => !isCurrentAttackDisabled(el) && isCurrentAttackStatus(el));

    if (attack) {
        return useAttack(attack, getAttackName(attack));
    }

    return false;
};

const replace = async (name) => {
    console.log('replace', name);
    await clickButton(BattleButtons.REPLACE);
    while (!isOpenSelect() || !getAvailableSelectButton()) {
        await sleep(SHORT_DELAY);
    }
    const pokemon = getAvailableSelectButton(name);

    if (pokemon) {
        pokemon.click();
        console.log('replace click', name);

        while (!getName()?.includes(name) && !isTrapped()) {
            await sleep(SHORT_DELAY);
        }

        if (isTrapped()) {
            if (getButton(BattleButtons.TO_ATTACKS)) {
                await clickButton(BattleButtons.TO_ATTACKS);
            }

            return false;
        }

        return true;
    } else {
        playErrorAlert();
        console.log('replace error');

        return false;
    }
}

const finishBattle = async (callback) => {
    console.log('finishBattle')
    await stopBattle(true);

    await withPokemonCenter(callback);
};

const isLoseBlock = async () => {
    if (isLose()) {
        console.log('Проиграли');
        await finishBattle();
        return true;
    }
    return false;
}

const getPokeballButton = (pokeballName) => (
    document.querySelector(`.bg-bg-default button[title="${pokeballName}"].rounded-lg`)
)

const tryUsePokeball = async (pokeballName) => {
    const pokeball = getPokeballButton(pokeballName)
        ?? getPokeballButton(POKEBALL);

    if (!pokeball) {
        console.error('Нет покеболов');
        return false;
    }

    console.log(pokeball);
    pokeball.click();
    console.log(pokeballName);
    await sleep(LONG_DELAY);
    await waitLoading();

    if (getPokeballButton(pokeballName) || getPokeballButton(POKEBALL)) {
        await clickButton(BattleButtons.CATCH);
    }

    return true;
}

const thiefBlock = (name) => {
    if (isThief()) {
        takeOffItem(name);
    }
}

const standartBattle = async ({
    logName = 'standartBattle',
    isSuccess = () => false,
    attackCallback = () => tryAttack(),
                              } = {}) => {
    console.log(logName, getName(true));
    status = logName;

    const name = getName();
    while (true) {
        console.log(logName, 'цикл');

        if (isWin() || await isLoseBlock()) {
            thiefBlock(name)
            break;
        }

        if (isSuccess()) {
            console.log(logName, 'конец цикла - успех');
            status = '';
            message = '';

            return true;
        }

        if (isTextContentIncludes(IS_RUN_AWAY)) {
            playErrorAlert();
            break;
        }

        if (isCanAttack()) {
            if (!attackCallback()) {
                await finishBattle();
                break;
            }
        }

        await sleep(LONG_DELAY);
        await waitLoading();
    }

    status = '';
    message = '';
    console.log(logName, 'конец');

    return false;
}

const startLeveling = async (pickUpPokemon, toxicPokemon) => {
    console.log('startLeveling', getName(), isMultiAttacks());
    status = 'isStartLeveling';

    const name = getName();
    const opponentName = getName(true);

    if (isMultiAttacks() || TOXIC_ATTACK_IMMUNE_POKEMON_LIST.includes(getName(true))) {
        await replace(pickUpPokemon ?? toxicPokemon);
        await standartBattle();

        status = '';
        return;
    }

    await replace(toxicPokemon);

    const isSuccess =  await standartBattle({
        logName: 'prepareOpponent',
        isSuccess: () => isFailByPoisonOnNextRound(opponentName),
        attackCallback: () => {
            if (!isPoison(true)) {
                return tryAttack(TOXIC_ATTACK)
            } else {
                return tryStatusAttack()
            }
        }
    })

    if (isSuccess) {
        await replace(name);
        await standartBattle();
    }

    status = '';
    console.log('startLeveling конец');
};

const startLevelingBlock = async (pickUpPokemon, toxicPokemon) => {
    if (!isBattleGoingOn()) {
        return;
    }

    const levelDifference = getLvl() - getLvl(true);

    if (levelDifference <= LEVEL_EXCESS || (isCanAttack() && isAllAttackStatus())) {
        await startLeveling(pickUpPokemon, toxicPokemon);
        return true;
    }
};

const catchPokemon = async (falseAttackPokemon, hypnosisPokemon, pokeballName = POKEBALL) => {
    console.log('catchPokemon', getName(true));
    status = 'isCatch';

    const opponentName = getName(true);
    countPokemon(opponentName);

    const isFalseAttackImmune = FALSE_ATTACK_IMMUNE_POKEMON_LIST.includes(getName(true));

    if (!isFalseAttackImmune) {
        await replace(falseAttackPokemon);

        while (!isOneHP(true) && !isAttackEnd(FALSE_ATTACK) && (!isCanAttack() || !isAttackDisabled(FALSE_ATTACK))) {
            console.log('catchPokemon цикл 1');

            if (isWin()) {
                console.log('catchPokemon цикл 1 - Не удалось поймать');
                message = '';
                status = '';
                return;
            }

            if (isLose()) {
                while (!isOpenSelect() || !getAvailableSelectButton()) {
                    await sleep(SHORT_DELAY);
                }
                getAvailableSelectButton().click();
                break;
            }

            if (isCanAttack()) {
                tryAttack(FALSE_ATTACK);
            }

            await sleep(LONG_DELAY);
            await waitLoading();
        }
        console.log('catchPokemon конец цикл 1');
    }

    if (falseAttackPokemon !== hypnosisPokemon || isFalseAttackImmune) {
        await replace(hypnosisPokemon);
    }

    while (true) {
        await sleep(LONG_DELAY);
        await waitLoading();

        console.log('catchPokemon цикл 2')

        if (isCatch()) {
            console.log('catchPokemon цикл 2 - Пойман')
            await finishBattle(async () => {
                await putInNursery(1, true);
            });
            break;
        }

        if (isWin() || await isLoseBlock()) {
            console.log('catchPokemon цикл 2 - Не удалось поймать')
            break;
        }

        if (isCanAttack()) {
            if (!isFalseAttackImmune && !isOneHP(true) && !isAttackEnd(FALSE_ATTACK) && !isAttackDisabled(FALSE_ATTACK)) {
                tryAttack(FALSE_ATTACK);
                continue;
            }

            if (!isSleep(true) && !isAttackEnd(HYPNOSIS_ATTACK) && !isAttackDisabled(HYPNOSIS_ATTACK)) {
                tryAttack(HYPNOSIS_ATTACK);
                continue;
            }
        }

        if (canClick(BattleButtons.CATCH)) {
            await clickButton(BattleButtons.CATCH);
            while (!isTextContentIncludes(`Поймать ${opponentName}`)) {
                await sleep(SHORT_DELAY);
            }
            await sleep(SHORT_DELAY);
            await tryUsePokeball(pokeballName);
        }
    }

    message = '';
    status = '';
}

const catchBlock = async (ultraBallPokemonList, rarePokemonList, rareGirlPokemonList, rareBoyPokemonList, catchPokemonList, fairPokemonList, falseAttackPokemon, hypnosisPokemon) => {
    const opponentName = getName(true);
    const girl = isGirl(getStatBar(true));
    const boy = isBoy(getStatBar(true));
    console.log('opponentName', opponentName, isMultiAttacks(), message)

    if (isMultiAttacks()) {
        return false;
    }

    if (
        isPokemonInList(opponentName, rarePokemonList) ||
        (isShiny() && isPokemonInList(opponentName, [...catchPokemonList, ...rareGirlPokemonList, ...rareBoyPokemonList])) ||
        (girl && isPokemonInList(opponentName, rareGirlPokemonList)) ||
        (boy && isPokemonInList(opponentName, rareBoyPokemonList))
    ) {
        await catchPokemon(falseAttackPokemon, hypnosisPokemon, TECHNOBALL);
        return true;
    }

    if (isPokemonInList(opponentName, ultraBallPokemonList)) {
        await catchPokemon(falseAttackPokemon, hypnosisPokemon, ULTRABALL);
        return true;
    }
    if (
        isPokemonInList(opponentName, catchPokemonList) ||
        isShiny() ||
        (boy && isPokemonInList(opponentName, rareGirlPokemonList)) ||
        (girl && isPokemonInList(opponentName, rareBoyPokemonList)) ||
        (IS_FAIR && isPokemonInList(opponentName, fairPokemonList))
    ) {
        await catchPokemon(falseAttackPokemon, hypnosisPokemon);
        return true;
    }
}

const getAvailableActionName = () => (
    Object.values(Actions)
        .find(action => getActionsByName(action))
)

const tryUseAction = async () => {
    const name = getAvailableActionName();

    if (!name) {
        return false;
    }

    if (isActionOut(name)) {
        await withPokemonCenter();
    }

    getActionsByName(name).click();
    console.log(name);

    return true;
}

const goActions = async () => {
    await waitLoading();

    const region = await getRegionName();
    const locations = ACTIONS_LOCATIONS[region];
    await goTo(locations[0]);

    for (let i = 0; i < locations.length; i++) {
        const location = locations[i];
        const nextLocation = locations[i + 1];
        while (true) {
            if (!isBattleStart() && (getLocation() === location) && !status) {
                if (getButton(TWIST)) {
                    await clickButton(TWIST);
                }
                const isSuccess = await tryUseAction();
                if (!isSuccess) {
                    break;
                }
            }
            await sleep(SHORT_DELAY);
        }
        if (nextLocation) {
            await goTo(nextLocation);
        }
    }
};

const battle = async ({
                          label = COMMON_TEXT,
                          breakLvl,
                          nameTakenPokemon,
                          isUpToLvl = false,
                          isEvolve = false,
                          isShort = false,
                          ultraBallPokemonList = [],
                          rarePokemonList = [],
                          rareGirlPokemonList = [],
                          rareBoyPokemonList = [],
                          catchPokemonList = [],
                          fairPokemonList = [],
                          falseAttackPokemon,
                          hypnosisPokemon,
                          toxicPokemon,
                          pickUpPokemon,
                      }) => {
    let stop = false;

    await waitLoading();

    createWindow({
        buttons: [{label}],
        closeButton: STOP_TEXT,
        onClose: () => {
            stop = true;
        },
    });

    getMessages();

    while (!stop) {
        try {
            await waitLoading();

            if (!isBattleGoingOn()) {
                await sleep(SHORT_DELAY);
                continue;
            }

            const name = getName();

            countTime(); // сбор статистики

            if (!isShort && await catchBlock(ultraBallPokemonList, rarePokemonList, rareGirlPokemonList, rareBoyPokemonList, catchPokemonList, fairPokemonList, falseAttackPokemon, hypnosisPokemon)) {
                continue;
            }

            if (isEvolve || isUpToLvl) {
                const shouldStop =
                    isEvolve
                        ? isPokemonInList(name, Object.values(EVOLVED_POKEMON_NAME))
                        : isLVL(breakLvl);

                if (shouldStop) {
                    await finishBattle(async () => {
                        await putAndTakePokemonFromNursery(name, nameTakenPokemon, breakLvl - 1);
                    });
                    continue;
                }
            }

            if ((isEvolve || isUpToLvl) && await startLevelingBlock(pickUpPokemon, toxicPokemon)) {
                continue;
            }

            await standartBattle();
        } catch (error) {
            playErrorAlert();
            console.error(error);
        }
    }
    console.log('stop', stop)
};

/**
 * Создает окно с кнопками запускающими автобой, есть режим Стандарт, До уровня, До эволюции, Короткий(без ловли покемонов)
 * @param {number} breakLvl Уровень при котором происходит замена покемона (До уровня)
 * @param {string} upToLvlPokemon Имя покемона на которого будет заменён текущий когда он либо достигнет необходимого уровня (До уровня)
 * @param {string} evolvePokemon Имя покемона на которого будет заменён текущий когда он либо достигнет необходимой эволюции (До эволюции)
 * @param {string[]} ultraBallPokemonList Список покемонов которые ловятся ультраболлом
 * @param {string[]} rarePokemonList Список покемонов которые ловятся технобол
 * @param {string[]} rareGirlPokemonList Список покемонов девочек которые ловятся технобол
 * @param {string[]} rareBoyPokemonList Список покемонов мальчиков которые ловятся технобол
 * @param {string[]} catchPokemonList Список покемонов которые ловятся покеболом
 * @param {string[]} fairPokemonList Список покемонов которые ловятся для ярмарки
 * @param {string} falseAttackPokemon Имя покемона с атакой Ложный удар - для Ловли покемона
 * @param {string} hypnosisPokemon Имя покемона с атакой Гипноз - для Ловли покемона
 * @param {string} toxicPokemon Имя покемона с атакой Яд который используется при подготовке покемона (До уровня, До эволюции)
 * @param {string} pickUpPokemon Имя покемона со способностью Сбор предметов который используется при подготовке покемона, если Яд неэффективен (До уровня, До эволюции)
 */
const createBattleWindow = ({
                                breakLvl,
                                upToLvlPokemon,
                                evolvePokemon,
                                ultraBallPokemonList = [],
                                rarePokemonList = [],
                                rareGirlPokemonList = [],
                                rareBoyPokemonList = [],
                                catchPokemonList = [],
                                fairPokemonList = [],
                                falseAttackPokemon,
                                hypnosisPokemon,
                                toxicPokemon,
                                pickUpPokemon,
                            }) => {
    createWindow({
        buttons: [
            {
                label: COMMON_TEXT,
                onClick: () => battle({
                    ultraBallPokemonList,
                    rarePokemonList,
                    rareGirlPokemonList,
                    rareBoyPokemonList,
                    catchPokemonList,
                    fairPokemonList,
                    falseAttackPokemon,
                    hypnosisPokemon,
                }),
            },
            {
                label: UP_TO_LEVEL_TEXT,
                onClick: () => battle({
                    label: UP_TO_LEVEL_TEXT,
                    breakLvl,
                    nameTakenPokemon: upToLvlPokemon,
                    isUpToLvl: true,
                    ultraBallPokemonList,
                    rarePokemonList,
                    rareGirlPokemonList,
                    rareBoyPokemonList,
                    catchPokemonList,
                    fairPokemonList,
                    falseAttackPokemon,
                    hypnosisPokemon,
                    toxicPokemon,
                    pickUpPokemon,
                }),
            },
            {
                label: EVOLVE_TEXT,
                onClick: () => battle({
                    label: EVOLVE_TEXT,
                    nameTakenPokemon: evolvePokemon,
                    isEvolve: true,
                    ultraBallPokemonList,
                    rarePokemonList,
                    rareGirlPokemonList,
                    rareBoyPokemonList,
                    catchPokemonList,
                    fairPokemonList,
                    falseAttackPokemon,
                    hypnosisPokemon,
                    toxicPokemon,
                    pickUpPokemon,
                }),
            },
            {
                label: SHORT_TEXT,
                onClick: () => battle({
                    label: SHORT_TEXT,
                    isShort: true,
                }),
            },
        ],
    });
};

/*
const getHPInTeam = () => (
    document.querySelector('.animate-slide-up-fade .h-full.bg-health-high').parentElement.parentElement.title.replace('Здоровье ', '')
)

const getAvailableAttackTypesInTeam = () => (
    getAttacksInTeam()
        .filter(el =>
            !isCurrentAttackStatus(el) &&
            !isCurrentAttackEnd(el) &&
            !isAttackWithName(el, FALSE_ATTACK)
        )
        .map(el => getAttackType(el))
);

const getAttackNamesInTeam = () => (
    getAttacksInTeam().map(el => getAttackName(el))
);

const haveNoStatusAttackInTeam = () => (
    getAttacksInTeam().some(el => !isCurrentAttackStatus(el))
)

const getSlotsInfo = async () => {
    const slotsInfo = [];

    const pokemon = getTeam();
    const empty = getEmptySlotsCount();

    for (let i = 0; i < POKEMON_SLOTS - empty; i++) {
        pokemon[i].click();
        await waitForVisible('.animate-slide-up-fade');

        const name = getNameInTeam(pokemon[i]);
        const hp = getHPInTeam();
        const attackTypes = getAvailableAttackTypesInTeam();
        const attacks = getAttackNamesInTeam();

        slotsInfo.push({
            name,
            canSelect: !hp.startsWith('0/') && attackTypes.length > 0,
            attackTypes,
            attacks
        });

        await closePokemonInfo();
    }

    return slotsInfo;
};

if (getLocation() === 'Дорога чемпиона') {
    await battleChampionRoad();
    continue;
}

if (getLocation() === 'Раскопки') {
    await battleMuseum();
    continue;
}

const getOpponentInfo = async () => {
    const opponentName = getName(true);

    return MUSEUM_OPPONENTS.find(({name}) => name === opponentName) ?? {
        weaknesses: [],
        strength: [],
    }
}

const isAttackEffective = (attackType, opponentInfo) => (
    opponentInfo.weaknesses.includes(attackType)
);

const isAttackNotResisted = (attackType, opponentInfo) => (
    !opponentInfo.strength.includes(attackType)
);

const tryAttacks = (opponentInfo, unableResisted) => {
    const attack = getAvailableAttacks()
        .filter(attack => unableResisted || isAttackNotResisted(getAttackType(attack), opponentInfo))
        .map(attack => ({
            attack,
            isGood: isAttackEffective(getAttackType(attack), opponentInfo),
        }))
        .sort((a, b) => Number(b.isGood) - Number(a.isGood))
        .find(({attack}) => canUseAttack(attack));

    if (!attack) {
        console.log('Нет доступных атак');
        console.log(JSON.stringify(getAvailableAttacks().map(el => getAttackName(el))), JSON.stringify(opponentInfo));

        return false;
    }

    return useAttack(attack.attack);
};

const findBestPokemon = (slotsInfo, opponentInfo) => (
    slotsInfo.find(({canSelect, attackTypes}) =>
        canSelect &&
        attackTypes.some(type => isAttackEffective(type, opponentInfo))
    ) ?? slotsInfo.find(({canSelect, attackTypes}) =>
        canSelect &&
        attackTypes.some(type => isAttackNotResisted(type, opponentInfo))
    )
);

const findPokemonByOpponentInfo = async (opponentInfo) => {
    const slotsInfo = await getSlotsInfo();
    console.log('replacePokemon', JSON.stringify(slotsInfo, null, 2));

    const bestPokemon = findBestPokemon(slotsInfo, opponentInfo);
    console.log('findBestPokemon', bestPokemon)

    if (!bestPokemon) {
        const pokemon = slotsInfo.find(({canSelect}) => canSelect);
        console.log('findPokemon', pokemon)
        return {pokemon}
    }

    return {bestPokemon};
};

const completeExcavations = async () => {
    console.log('Проиграли');
    playErrorAlert();
    await stopBattle(true);
    await go['Завершить раскопки'];
};

const battleChampionRoad = async () => {
    while (getLocation() === 'Дорога чемпиона') {
        await waitLoading();
    }
}

const battleMuseum = async () => {
    status = 'isMuseum';

    let unableResisted = false;

    while (getLocation() === 'Раскопки') {
        const name = getName();
        const opponentInfo = getOpponentInfo();

        if (isHalfHP() && isCanAttack() && tryHeal()) {
            await waitLoading();
            continue;
        }

        if ((isCanAttack() && !tryAttacks(opponentInfo, unableResisted)) || (isLose() && !isLoseFinally()) {
            const {bestPokemon, pokemon} = await findPokemonByOpponentInfo(opponentInfo);
            const newPokemon = bestPokemon ?? pokemon;

            if (!bestPokemon) {
                unableResisted = true;
            }

            if (!newPokemon) {
                await completeExcavations();
                break;
            }

            if (newPokemon.name !== name) {
                await replace(newPokemon.name);
                await makePokemonMain(newPokemon.name);
            }
        } else if (isLoseFinally()) {
            await completeExcavations();
            break;
        }

        await waitLoading();
    }

    message = '';
    status = '';
};
 */