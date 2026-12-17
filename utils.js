let regionName = '';
let status = ''

// Общее

const isPokemonInList = (name, pokemonList) => (
    pokemonList.includes(name)
)

const waitLoading = async () => {
    await sleep(SHORT_DELAY);
    while (LOADING_TEXT.some(el => isTextContentIncludes(el))) {
        await sleep(SHORT_DELAY);
    }
}

const getAlerts = () => (
    Array.from(document.querySelectorAll('section[aria-label="Notifications alt+T"] li'))
)

const haveAlertWithText = (text) => {
    const alerts = getAlerts();
    return alerts.some(el => el.textContent.includes(text));
}

const closeModal = async (selector) => {
    const modal = document.querySelector(selector);
    modal?.querySelector('button[title="Закрыть"]').click();
    await sleep(SHORT_DELAY);
}

const getAccountName = () => (
    document.querySelector('button.rounded-full').getAttribute('aria-label').replace('Профиль игрока ', '')
)

const openProfile = async () => {
    await clickAriaLabel(`Профиль игрока ${getAccountName()}`);
    await clickButton('Профиль');
    await waitForVisible('div.bg-bg-whitesmoke');
}

const getRegionName = async () => {
    await openProfile();
    await waitForVisible('div.bg-bg-whitesmoke span.bg-health-high');
    await sleep(LONG_DELAY);
    const regionName = document.querySelector('div.bg-bg-whitesmoke span.bg-health-high').textContent;
    await closeModal('div.bg-bg-whitesmoke');

    return regionName;
}

const getSex = (el = document) => (
    getSvgAriaLabel(el)
)

const isBoy = (el) => (
    getSex(el) === Sex.BOY
)

const isGirl = (el) => (
    getSex(el) === Sex.GIRL
)

const buyInMarket = async (name, count = 1) => {
    await clickButton('Продавец');
    await clickButton('Покемаркет');
    await clickButton('Хочу купить');
    await clickButton(name);
    fillInput({ariaLabel: 'Количество', text: count});
    await clickButton('Купить');
    await closeModal('div.bg-bg-whitesmoke');
}

const getFind = async () => {
    while (true) {
        await waitLoading();

        const button = Array.from(document.querySelectorAll('button.z-50'))
            .find(el => el.getAttribute('aria-label').includes('Находка'))

        if (button) {
            button.click();
            await waitLoading();
        }
    }
}

// ~~~~~~~~~~ Навигация ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const getLocationBlock = () => document.querySelector('div.absolute.overflow-y-auto.z-20');

const getLocation = () => getLocationBlock().querySelector('div:nth-child(1) > div').textContent;

const getMoveButtons = () => Array.from(getLocationBlock().querySelectorAll('div:nth-child(2) > button'));

const getActionsByName = (name) => (
    getElementByText('div.flex-col.gap-1 button', name)
)

const isActionOut = (name) => (
    getActionsByName(name).querySelector('p.flex').textContent.startsWith('Заряды 0/')
)

const go = async (path) => {
    console.log('go', path);

    for (const location of path) {
        const prevLocation = getLocation();
        const move = getButton(location);

        if (!move && getActionsByName(Actions.CUT)) {
            getActionsByName(Actions.CUT).click();
            await waitLoading();
        }

        console.log('go wait', location);
        await clickButton(location);
        await waitLoading();

        if (prevLocation === getLocation()) {
            await sleep(LONG_DELAY);

            if (prevLocation === getLocation()) {
                await stopBattle(true);

                console.log('go wait 2', location);
                while ((!getButton(location) || getButton(location).disabled) && getLocation() !== location) {
                    await sleep(SHORT_DELAY);
                }
                const button = getButton(location);
                if (button) {
                    button.click();
                    console.log('clickButton', name);
                    await sleep(SHORT_DELAY);
                    await waitLoading();
                }
            }
        }
    }

    console.log('go result', path, '->', getLocation());
};

const getMapLoc = () => {
    const currentLocation = getLocation(); // Текущая локация

    const buttonLabels = getMoveButtons().map(button => button.textContent.trim());

    return {
        name: currentLocation,
        connections: buttonLabels.map(label => ({label}))
    };
}

const isLocationInMap = (map, location) => (
    map.some(loc => loc.name === location)
);

const getMapLocation = (map, location = getMapLoc()) => (
    map.find(
        mapLocation =>
            mapLocation.name === location.name &&
            location.connections.some(({label}) => label === mapLocation.connections[0].label)
    )
);

const findMapInRegion = (regionData, currentLocation) => {
    if (Array.isArray(regionData)) {
        return currentLocation
            ? isLocationInMap(regionData, currentLocation) ? regionData : null
            : regionData;
    }

    return Object.values(regionData).find(map => {
        return currentLocation
            ? isLocationInMap(map, currentLocation)
            : getMapLocation(map); // Или другая ваша логика по умолчанию
    });
};

const getMap = async (checkRegion = false) => {
    if (!regionName || checkRegion) {
        regionName = await getRegionName();
    }
    if (regionName === '...') {
        const currentLocation = getLocation();

        for (const regionData of Object.values(REGIONS)) {
            const foundMap = findMapInRegion(regionData, currentLocation);
            if (foundMap) {
                return foundMap;
            }
        }
    }

    const region = REGIONS[regionName];
    return findMapInRegion(region);
};

function findPath(map, start, to) {
    const queue = [
        {
            location: start,
            path: []
        }
    ];

    const visited = new Set([start.id]);

    while (queue.length > 0) {
        const {location, path} = queue.shift();

        if (location.name === to) {
            return path;
        }

        for (const connection of location.connections) {
            if (visited.has(connection.targetId)) {
                continue;
            }

            const nextLocation = map.find(
                location => location.id === connection.targetId
            );

            if (!nextLocation) {
                continue;
            }

            visited.add(nextLocation.id);

            queue.push({
                location: nextLocation,
                path: [...path, connection.label]
            });
        }
    }

    return null;
}

const goTo = async (location = 'Алабастия', checkRegion) => {
    console.log('Пытаемся попасть в', location);

    const currentMap = await getMap(checkRegion);

    if (isLocationInMap(currentMap, location)) {
        console.log('Перемещаетмся в пределах региона');
        const start = getMapLocation(currentMap);
        await go(findPath(currentMap, start, location));

        return;
    }

    if (currentMap === KANTO && isLocationInMap(JOHTO, location)) {
        console.log('Из Канто в Джото');
        await goTo('Маршрут 27');
        await go(['Нью-Барк']);
        await goTo(location, true);

        return;
    }

    if (currentMap === JOHTO && isLocationInMap(KANTO, location)) {
        console.log('Из Джото в Канто');
        await goTo('Нью-Барк');
        await go(['Маршрут 27']);
        await goTo(location, true);

        return;
    }

    if (currentMap === FAIR && !isLocationInMap(FAIR, location)) {
        await goTo(FAIR_LOCATION);
        await go(['Покинуть ярмарку']);
        await goTo(location, true);

        return;
    }

    if (currentMap !== FAIR && isLocationInMap(FAIR, location)) {
        await goTo('Церулин', checkRegion);
        await clickButton('Мастер телепортации');
        //await clickNext();
        //await clickOn('Ярмарка');
        await goTo(location, true);

        return;
    }

    console.log('Невозможно попасть в', location);
};

const goToPokemonCenter = async () => {
    console.log('goToPokemonCenter');
    let min = Infinity;
    let resultPath = [];
    for (let location of POKEMON_CENTER_NAMES) {
        const currentMap = await getMap();
        const start = getMapLocation(currentMap);
        const path = findPath(currentMap, start, location);
        if (path?.length < min) {
            min = path.length;
            resultPath = path;
        }
    }
    await go(resultPath);
}

const goToFair = async () => {
    if (getLocation() !== FAIR_LOCATION) {
        await stopBattle();

        await goTo(FAIR_LOCATION, true);
    }
}

// ~~~~~~~~~~ Атаки ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const getAttacks = () => (
    Array.from(document.querySelectorAll('.border-map-card-edge .relative  div.grid  div button:last-child'))
)

const isCurrentAttackDisabled = (attack) => attack.disabled

const isCurrentAttackEnd = (attack) => (
    attack.querySelector('span:last-child span:last-child').textContent.startsWith('0/')
)

const isCurrentAttackStatus = (attack) => (
    Boolean(attack.querySelector('span:last-child span[title="Статусная"]'))
);

const getAttackName = (attack) => (
    attack.querySelector('span').textContent
);

const isAttackWithName = (attack, name) => (
    getAttackName(attack) === name
);

const getAttackType = (attack) => (
    TYPES[attack.parentElement.querySelector('button path').getAttribute('fill')]
);

const getAvailableAttack = () => (
    getAttacks().find(attack => !isCurrentAttackDisabled(attack))
);

// ~~~~~~~~~~ Бой ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const isBattleOpen = () => (
    Boolean(document.querySelector('.border-map-card-edge .relative'))
)

const getStatBars = () => (
    Array.from(document.querySelectorAll('div.statbar'))
)

const getStatBar = (isOpponent) => {
    const statBars = getStatBars();

    return statBars.find(el => isOpponent ? el.style.top !== '120px' : el.style.top === '120px')
};

const getStatus = (isOpponent) => (
    getStatBar(isOpponent)?.querySelector('div.status')?.textContent ?? ''
)

const isOpenSelect = () => (
    isTextContentIncludes('Кого выпустить')
)

const getSelectButtons = () => (
    Array.from(document.querySelectorAll('.border-map-card-edge .relative  div.grid  div button:last-child'))
)

const getAvailableSelectButton = (name = '') => (
    getSelectButtons().find(el => !el.disabled && el.textContent.includes(name))
)

const close = async () => {
    await clickButton(BattleButtons.CONTINUE);
}

const canClick = (name) => (
    getButton(name) && !getButton(name).disabled
)

const isTrapped = () => (
    !canClick(BattleButtons.RUN_AWAY) && canClick(BattleButtons.INVENTORY)
)

const tryRunAway = async () => {
    while (!canClick(BattleButtons.CONTINUE)) {
        console.log('tryRunAway', canClick(BattleButtons.CONTINUE), canClick(BattleButtons.RUN_AWAY))

        if (canClick(BattleButtons.RUN_AWAY)) {
            await clickButton(BattleButtons.RUN_AWAY);
            await clickButton('Сбежать');
        }

        if (isTrapped()) {
            console.log('isTrapped')
            getAvailableAttack().click();
        }

        if (getButton(BattleButtons.TO_ATTACKS)) {
            await clickButton(BattleButtons.TO_ATTACKS);
        }

        const pokemon = getAvailableSelectButton();
        if (isOpenSelect() && pokemon) {
            pokemon.click();
            console.log('tryRunAway select pokemon');
        }

        await sleep(LONG_DELAY);
    }
    console.log('tryRunAway конец')
}

const stopBattle = async (isStatus) => {
    console.log('stopBattle')
    while (status && !isStatus) {
        console.log('Wait stop battle', status);
        await sleep(SHORT_DELAY);
    }
    if (isBattleOpen()) {
        console.log('tryCloseBattle')
        await tryRunAway();
        await close();
    }
}

// ~~~~~~~~~~ Команда ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const getTeam = () => (
    Array.from(document.querySelectorAll('.absolute.z-20.flex-col.gap-1 button'))
)

const getEmptySlotsCount = () => (
    POKEMON_SLOTS - getTeam().length
)

const getNameInTeam = (pokemon) => (
    pokemon.title.split(', ')[0]
)

const getPokemonInTeam = (name, lvl) => (
    getTeam().find(el => getNameInTeam(el) === name && (!lvl || Number(el.textContent) === lvl))
)

const clickPokemonInTeam = async (name) => {
    getPokemonInTeam(name).click();
    await waitForVisible('.animate-slide-up-fade');
};

const closePokemonInfo = async () => {
    await closeModal('.animate-slide-up-fade');
    await waitForNotVisible('.animate-slide-up-fade');
}

const clickPokemonInfoMenu = async (text) => {
    await clickAriaLabel('Действия с покемоном');
    await clickButton(text);
    await sleep(SHORT_DELAY);
};

const makePokemonMain = async (name) => {
    await clickPokemonInTeam(name);
    await clickPokemonInfoMenu(PokemonInfoMenu.MAKE_MAIN);
    await closePokemonInfo();
};

const tryTakeOffItem = async () => {
    while (true) {
        document.querySelector('.animate-slide-up-fade .items-end button').click();
        let count = 0;
        while (!getButton('Снять') && count < 5) {
            await sleep(SHORT_DELAY);
            count++;
        }
        if (getButton('Снять') && !getButton('Снять').disabled) {
            getButton('Снять').click();
            await sleep(SHORT_DELAY);
            break;
        }
    }
}

const takeOffItem = async (name) => {
    await clickPokemonInTeam(name);
    await tryTakeOffItem();
    await closePokemonInfo();
};

const rename = async (name) => {
    await clickPokemonInfoMenu(PokemonInfoMenu.RENAME);
    await waitForVisible('[placeholder="Придумайте имя"]');
    fillInput({placeholder: 'Придумайте имя', text: name});
    await clickButton('OK');
    await sleep(SHORT_DELAY);
    await closePokemonInfo();
}

const throwAway = async () => {
    await clickPokemonInfoMenu(PokemonInfoMenu.THROW_AWAY);
    await clickButton(PokemonInfoMenu.THROW_AWAY);
    await waitForNotVisible('.animate-slide-up-fade');
}

const getLvlInTeam = () => (
    Number(document.querySelector('.animate-slide-up-fade h3 span.ml-auto').textContent.replace('ур.', ''))
)

const isShinyInTeam = () => (
    document.querySelector('.animate-slide-up-fade em')
)

const getGencodeInTeam = () => {
    const text = document.querySelector('.animate-slide-up-fade .mb-2 > div span.font-bold').textContent;
    return text.split(' ')[0];
}

const getAttacksInTeam = () => (
    Array.from(document.querySelectorAll('.animate-slide-up-fade div.grid.grid-cols-2 button'))
)

const haveAttackInTeam = (name) => (
    getAttacksInTeam().some(el => isAttackWithName(el, name))
)

const selectAttackInTeam = async (name) => {
    getAttacksInTeam()[0].click();
    await clickButton('Заменить атаку');

    await clickButton(name);
    await clickButton('Заменить');
}

// ~~~~~~~~~~ Питомник ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const openNursery = async () => {
    await clickButton('Открыть питомник');
    await waitLoading();
    while (!Array.from(document.querySelectorAll('header')).some(el => el.textContent.includes('Питомник'))) {
        await sleep(SHORT_DELAY);
    }
}

const getPokemonListInNursery = () => (
    Array.from(document.querySelectorAll('section.overflow-hidden ul button'))
)

const getNext = () => {
    const buttons = Array.from(document.querySelectorAll('section.overflow-hidden nav button'));

    if (buttons.length === 0) {
        return
    }

    const currentButton = Number(buttons.find(el => el.getAttribute('aria-current') === 'page').textContent);
    const lastButton = Number(buttons.at(-1).textContent);

    if (currentButton < lastButton) {
        return buttons.find(el => el.textContent === String(currentButton + 1))
    }
}

const waitInNursery = async () => {
    while (document.querySelector('section.overflow-hidden ul')?.className.includes('opancity-50')) {
        await sleep(SHORT_DELAY);
    }
    await sleep(LONG_DELAY);
}

const clickNext = async () => {
    const next = getNext();

    if (!next) {
        return false;
    }

    next.click();
    await waitInNursery();
    return true;
}

const getNameInNursery = (pokemon) => (
    pokemon.querySelector('.bottom-0.left-0').textContent.split('. ')[1]
)

const getGencodeInNursery = (pokemon) => (
    pokemon.querySelector('.bg-bg-subtle').textContent.split('(')[0]
)

const getFirstGencode = () => (
    getGencodeInNursery(document.querySelector('section.overflow-hidden ul button'))
)

const getLetterInNursery = (pokemon) => (
    pokemon.querySelector('.bg-border-default.text-content-subtle')?.textContent
)

const getLvlRange = (minLvl, maxLvl) => (
    `${minLvl ?? 1}-${maxLvl ?? 100}`
)

const clearFilters = async (filters) => {
    for (let name of filters) {
        await clickAriaLabel(`Убрать фильтр «${name}»`);
    }
    await clickAriaLabel('Очистить поиск');
    await sleep(LONG_DELAY);
    while (document.querySelector('input[placeholder="Имя или номер покемона..."]').value !== '') {
        await sleep(SHORT_DELAY);
    }
}

const searchInNursery = async ({
                                   value,
                                   minLvl,
                                   maxLvl,
                                   letter,
                                   ability,
                                   allowedShiny
                               }) => {
    const filters = [];

    fillInput({placeholder: 'Имя или номер покемона...', text: value});
    await waitLoading();
    await waitInNursery();

    if (minLvl || maxLvl || letter || ability || !allowedShiny) {
        if (!getButton('Добавить фильтр')) {
            await clickAriaLabel('Расширенный поиск');
        }

        if (minLvl || maxLvl) {
            filters.push('Уровень');
            await clickButton('Добавить фильтр');
            await clickButton('Уровень');
            await fillInput({placeholder: '12 или 12-40', text: getLvlRange(minLvl, maxLvl)});
        }

        if (letter) {
            filters.push('Разведение');
            await clickButton('Добавить фильтр');
            await clickButton('Разведение');
            await clickButton(`группа ${letter}`)
        }

        if (ability) {
            filters.push('Способность');
            await clickButton('Добавить фильтр');
            await clickButton('Способность');
            await fillInput({placeholder: 'Название способности…', text: ability});
            await clickButton(ability);
        }

        if (!allowedShiny) {
            filters.push('Окрас');
            await clickButton('Добавить фильтр');
            await clickButton('Окрас');
            await clickButton('без окраса')
        }
        await clickButton('Добавить фильтр');
        await waitInNursery();
    }

    return filters;
}

const getGencodeInfo = (gencode, minGen) => {
    const gens = [];
    let min = Infinity;
    let max = -Infinity;

    const values = gencode.split(/[A-Z]/).filter(Boolean);
    for (let i = 0; i < values.length; i++) {
        const current = Number(values[i]);
        if (current >= minGen) {
            gens.push(GENES[i]);
            min = Math.min(min, current);
            max = Math.max(max, current);
        }
    }

    return {
        gens,
        min,
        max,
        hasAllGenes: gens.length === GENES.length,
        hasNoGenes: gens.length === 0,
    };
};

const takePokemon = async ({
                               name = '',
                               gencode,
                               sex,
                               girlMaxGen = 100,
                               boyMaxGen = 100,
                           }) => {
    console.log('takePokemon', name);
    while (true) {
        const pokemonList = getPokemonListInNursery();

        for (let el of pokemonList) {
            const isName = !name || getNameInNursery(el).includes(name);
            const isGencode = !gencode || getGencodeInNursery(el) === gencode;
            const isSex = !sex || getSex(el) === sex;
            const {hasNoGenes} = getGencodeInfo(getGencodeInNursery(el), isGirl(el) ? girlMaxGen : boyMaxGen)
            if (isGencode && isName && isSex && hasNoGenes) {
                el.click();
                while (isTextContentIncludes('Выберите покемона, чтобы посмотреть подробности')) {
                    await sleep(SHORT_DELAY);
                }
                await clickButton('Взять в команду');
                while (!isTextContentIncludes('Выберите покемона, чтобы посмотреть подробности')) {
                    await sleep(SHORT_DELAY);
                }
                return true;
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

    return false;
}

const takeFromNursery = async ({
                                   quantity = 1,
                                   gencode,
                                   name,
                                   number,
                                   minLvl,
                                   maxLvl,
                                   ability,
                                   sex,
                                   letter,
                                   girlMaxGen,
                                   boyMaxGen,
                                   allowedShiny = false
                               }) => {
    const filters = await searchInNursery({
        value: number ?? name,
        minLvl,
        maxLvl,
        letter,
        ability,
        allowedShiny
    });

    let count = 0;
    for (let i = 0; i < quantity; i++) {
        if (await takePokemon({
            gencode,
            name,
            ability,
            sex,
            girlMaxGen,
            boyMaxGen,
        })) {
            count++
        } else {
            break;
        }
    }

    await clearFilters(filters);

    return count;
}

const putInNursery = async (count = 1, isTakeOff) => {
    for (let i = 0; i < count; i++) {
        const pokemon = getTeam();
        pokemon[pokemon.length - 1].click();
        await waitForVisible('.animate-slide-up-fade');
        if (isTakeOff && !document.querySelector('button[title="Ничего не держит"]')) {
            await tryTakeOffItem();
        }
        await clickAriaLabel('В питомник');
        await waitForNotVisible('.animate-slide-up-fade');
    }
}

const putInNurseryFirst = async () => {
    getTeam()[0].click();
    await waitForVisible('.animate-slide-up-fade');
    await clickAriaLabel('В питомник');
    await waitForNotVisible('.animate-slide-up-fade');
}

const putInNurseryByName = async (name) => {
    await clickPokemonInTeam(name);
    await clickAriaLabel('В питомник');
}

const healPokemon = async () => {
    await clickButton('Вылечить команду — бесплатно');
    await waitLoading();
};

const putPokemonInNursery = async (name) => {
    if (name in EVOLVED_POKEMON_NAME) {
        await putInNurseryByName(EVOLVED_POKEMON_NAME[name]);
    } else {
        await putInNurseryByName(name);
    }
};

const putAndTakePokemonFromNursery = async (name, nameTakenPokemon, maxLvl) => {
    await putPokemonInNursery(name);
    await openNursery();
    await takeFromNursery({name: nameTakenPokemon, maxLvl});
    await clickButton('Закрыть');
    await makePokemonMain(nameTakenPokemon);
};

const withPokemonCenter = async (callback = () => {
}) => {
    console.log('withPokemonCenter', getLocation());
    status = 'isPokemonCenter';

    const returnLocation = getLocation();

    await goToPokemonCenter();
    await healPokemon();

    await callback();

    await goTo(returnLocation);

    status = '';
};

// ~~~~~~~~~~ Чат ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const getClanChat = () => (
    Array.from(document.querySelectorAll('.relative.z-10 p'))
        .reverse()
        .filter(el => el.querySelector('span').textContent !== getAccountName())
        .map(el => {
            const span = Array.from(el.querySelectorAll('span'));

            return {
                id: el.parentElement.style.top,
                message: span.at(-1).textContent.toLowerCase().split(' '),
                isToMe: span.length === 3 && span[1].textContent === getAccountName()
            }
        })
)

const HI_MESSAGES = ['привет', 'ку', 'салам', 'добрый', 'доброе', 'кря', 'ведьма', 'ведьмы', 'ведьме', 'ведьму', 'спокойной']

const handleMessage = async () => {
    await waitLoading();

    while (!getElementByText('.text-content-emphasis', 'Клан')) {
        await sleep(SHORT_DELAY);
    }
    await clickButton('Клан');

    const notifiedMessages = new Set();

    while (true) {
        await sleep(SHORT_DELAY);

        if (!document.querySelector('.relative.z-10').textContent.includes('Клан')) {
            continue;
        }

        const chat = getClanChat();

        for (const {id, message, isToMe} of chat) {
            if (!notifiedMessages.has(id) &&
                (HI_MESSAGES.some(msg => message.includes(msg)) || isToMe)) {
                notifiedMessages.add(id);
                playNewMessageAlert();
                break;
            }
        }
    }
}

// ~~~~~~~~~~ Окно ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~


const refactorStyle = async () => {
    const style = document.createElement('style');

    style.textContent = `
        * {
            box-shadow: none !important;
            text-shadow: none !important;
            border: none !important;
            contain: none !important;
            --tw-gradient-from: transparent !important;
            --tw-gradient-to: transparent !important;
        }
        .z-40 {
            z-index: 0 !important;
        }
        .battle {
            font-family: Roboto,Verdana,sans-serif !important;
        }
        div.absolute.inset-0.z-20.flex.flex-col.items-center.justify-between.overflow-hidden.text-white {
            z-index: 0 !important;
        }
    `;

    document.head.appendChild(style);

    await sleep(1000);

    if (document.querySelector('.absolute.bottom-2')) {
        document.querySelector('.absolute.bottom-2').style = 'display: none';
    }
}

const replaceAva = async () => {
    await sleep(LONG_DELAY);
    await waitLoading();

    document.querySelector('button.rounded-full img').src = 'https://mega-orel.ru/img/ava.jpg'
}

const createWindow = async ({
                                text, buttons = [], closeButton = 'Закрыть', onClose = () => {
    }
                            }) => {
    await sleep(LONG_DELAY);
    await waitLoading();

    const buttonClassName = 'rounded-[5px] border border-map-card-edge bg-map-card px-3 text-center text-content-default py-px font-bold transition-colors hover:bg-bg-default disabled:opacity-60 cursor-pointer';

    const div = document.createElement('div');
    div.className = 'mt-2.5 flex flex-col gap-0.5';

    if (text) {
        const textElem = document.createElement('div');
        textElem.className = buttonClassName;
        textElem.textContent = text;
        div.appendChild(textElem);
    }

    buttons.forEach(({label, onClick}) => {
        const btn = document.createElement('button');
        btn.className = buttonClassName;
        btn.textContent = label;
        if (onClick) {
            btn.onclick = onClick;
        }
        div.appendChild(btn);
    });

    const closeBtn = document.createElement('button');
    closeBtn.className = buttonClassName;
    closeBtn.textContent = closeButton;
    closeBtn.onclick = () => {
        div.remove();
        onClose();
    };
    div.appendChild(closeBtn);

    getLocationBlock().appendChild(div);
};

const createHeaderButtons = async ({buttons = []}) => {
    await sleep(LONG_DELAY);
    await waitLoading();

    const nav = document.querySelector('div.relative.z-30.shrink-0.items-center');

    buttons.forEach(({label, onClick}) => {
        const button = document.createElement('button');

        button.className = 'tablet:block text-content-emphasis pl-2 pr-2 ml-2 transition-colors hover:bg-black/5 hover:text-content-hover';
        button.textContent = label;
        button.onclick = onClick;

        nav.prepend(button);
    });
};

/*
const SHORT_DELAY = 200;

const sleep = ms => new Promise(r => setTimeout(r, ms));

const fillInput = ({placeholder, ariaLabel, text}) => {
    const selector = placeholder ? `[placeholder="${placeholder}"]` : `[aria-label="${ariaLabel}"]`
    const input = document.querySelector(`input${selector}`);
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(input, text)

    const event = new Event('input', { bubbles: true});
    input.dispatchEvent(event);
}

const getElementByText = (selector, text, el = document) => {
    return Array.from(el.querySelectorAll(selector))
        .find(el => el.textContent.includes(text));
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
    await sleep(SHORT_DELAY);
}

const transfer = async (pokemonList) => {
    for (let pokemon of pokemonList) {
        fillInput({ placeholder: 'ID покемона, 24 символа', text: pokemon });
        await clickButton('Проверить');
        await clickButton('Перенести в питомник');
        while (getButton('Переносим')) {
            await sleep(SHORT_DELAY);
        }
        await sleep(500);
    }
}
*/