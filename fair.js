const FULL_TIME = 30 * 60 * 1000;

const IS_NEED_TICKET = 'требуется билет';

const FAIR_POKEMON_LOCATION = {
    'Зигзагун': 'Извилистая тропа',
    'Тэйллоу': 'Маршрут 5',
    'Гравелер': 'Горный склон',
    'Чатот': 'Лес Хоуса' ,
    'Манки': 'Маршрут 5',
    'Сурскит': 'Озеро Норк',
    'Шинкс': 'Извилистая тропа',
    'Гастродон': 'Маршрут 9',
    'Венонат': 'Маршрут 2',
    'Волторб': 'Маршрут 6',
    'Барбоч': 'Озеро Норк',
    'Мэджикарп': 'Озеро Норк',
};

const IMG_NAMES = {
    'Венонат': 'venonat',
    'Манки': 'mankey',
    'Голем': 'golem',
    'Волторб': 'voltorb',
    'Мэджикарп': 'magikarp',
    'Зигзагун': 'zigzagoon',
    'Тэйллоу': 'taillow',
    'Сурскит': 'surskit',
    'Барбоч': 'barboach',
    'Люксио': 'luxio',
    'Гастродон': 'gastrodon',
    'Чатот': 'chatot',
    'Анноун': 'unown'
};

const TICKETS = {
    'Цирк': 'Парк развлечений',
    'Лаборатория': 'Лаборатория',
    'Дикая охота': 'Бойцовский клуб'
}

const NPC_NAMES = {
    'Цирк': 'Униформист',
    'Лаборатория': 'Генетик',
    'Дикая охота': 'Коллекционер Грей'
}

const getTime = (...times) => (
    Math.min(
        ...times.filter(time => typeof time === 'number' && !isNaN(time)),
        FULL_TIME
    )
);

const getDialog = () => (
    document.querySelector('div#divMapDialog')
)

const clickNextButton = async () => {
    getDialog().querySelector('div.next-btn')?.click();
    await waitLoading();
}

const clickYes = async () => {
    getDialog().querySelector('i.fa-external-link-square')?.click();
    await waitLoading();
}

const getClockText = () => document.querySelector('div.relative.z-30.shrink-0.items-center .font-extrabold').textContent;

const isNeedTicket = () => (getDialog().textContent.toLowerCase().includes(IS_NEED_TICKET));

const getDialogInfos = () => (
    Array.from(getDialog().querySelectorAll('b')).map(el => el.textContent)
);

const isSecondDialog = () => getDialogInfos().length > 0;

const isQuestOnCoolDown = () => getDialog().textContent.includes('через');

const isQuestInProgress = () => getDialog().textContent.includes('осталось');

const getWaitingTime = () => {
    const text = getDialog().textContent;
    return Number(text.slice(text.indexOf('через') + 5, text.indexOf('мин')).trim()) * 60 * 1000;
}

const getProgressingTime = () => {
    const text = getDialog().textContent;
    return Number(text.slice(text.indexOf('осталось') + 8, text.indexOf('мин')).trim());
}

const givePokemon = async (name) => {
    await clickNextButton();
    await clickYes();
    //await selectPokemonByImgName(name, true);
}

const givePokemonToWorker = async () => {
    await clickButton('Работник');
    console.log(getDialog().textContent)
    if (isQuestOnCoolDown()) {
        return getWaitingTime();
    }

    await clickNextButton();
    await clickYes();

    //if (!getChooses()) {
        //return givePokemonToWorker();
    //}

    //await selectPokemonByImgName(imgName, true);

    if (haveAlertWithText('Покемон не подходит под условия!')) {
        await clickButton('Работник');
        await clickNextButton();
        await clickYes();
        //await selectPokemonByImgName(imgName, true, true);
    }
};

const shootingRange = async () => {
    await openNursery();
    const count = await takeFromNursery({
        name: SHOOTING_RANGE.name,
        minLvl: SHOOTING_RANGE.lvl
    });
    await clickButton('Закрыть');

    if (!count) {
        return {};
    }

    getPokemonInTeam(SHOOTING_RANGE.name, SHOOTING_RANGE.lvl).click();
    await waitForVisible('.MPT-nm');
    const number = document.querySelector('.MPT-nm').textContent.split('.')[0];
    if (number === SKITTY.number) {
        if (!haveAttackInTeam(SKITTY.attack)) {
            await selectAttackInTeam(SKITTY.attack);
        }
    }
    await closeModal(SHOOTING_RANGE.name);

    await goTo(SHOOTING_RANGE.name);
    const time = await givePokemonToWorker();
    await goTo(FAIR_LOCATION);
    if (time) {
        await putInNurseryByName(SHOOTING_RANGE.name);
    }
    return { time };
}

const takeTask = async (loc, next2) => {
    if (isSecondDialog()) {
        return;
    }
    if (next2) {
        await clickNextButton();
        await clickNextButton();
        await clickNextButton();
        await clickNextButton();
    }

    await clickNextButton();
    await clickYes();

    if (!isNeedTicket()) {
        return;
    }

    await goTo(FAIR_LOCATION);
    await clickButton('Касса');
    await buyInMarket(TICKETS[loc]);

    await goTo(loc);
    await clickButton(NPC_NAMES[loc]);
    await clickNextButton();
    await clickYes();
};

const goToCircus = async (fairGen) => {
    await goTo('Цирк');
    await clickButton('Униформист');
    console.log(getDialog().textContent)
    if (isQuestOnCoolDown()) {
        const time = getWaitingTime();
        await goTo(FAIR_LOCATION);

        return { time };
    }

    await takeTask('Цирк');

    const [pokemon, ability] = getDialogInfos();
    const [number, name] = pokemon.split('. ');

    await goTo(FAIR_LOCATION);
    await openNursery();
    const count = await takeFromNursery({
        name,
        number,
        ability,
        girlMaxGen: fairGen,
        boyMaxGen: fairGen
    });
    await clickButton('Закрыть');

    if (count) {
        await goTo('Цирк');
        await clickButton('Униформист');
        await givePokemon(name);
        await goTo(FAIR_LOCATION);
        return {};
    } else {
        createWindow({text: `${name} ${ability} ${getClockText()}`})
        return { name };
    }
}

const goToLab = async (fairGen) => {
    await goTo('Лаборатория');
    await clickButton('Генетик');
    console.log(getDialog().textContent)
    if (isQuestOnCoolDown()) {
        const time = getWaitingTime();
        await goTo(FAIR_LOCATION);

        return { time };
    }

    await takeTask('Лаборатория');

    const [pokemon, letter] = getDialogInfos();
    const [number, name] = pokemon.split('. ');

    await goTo(FAIR_LOCATION);
    await openNursery();
    const count1 = await takeFromNursery({
        name,
        number,
        sex: Sex.GIRL,
        letter,
        minLvl: 2,
        girlMaxGen: fairGen,
        boyMaxGen: fairGen,
    });
    const count2 = await takeFromNursery({
        name,
        number,
        sex: Sex.BOY,
        letter,
        minLvl: 2,
        girlMaxGen: fairGen,
        boyMaxGen: fairGen,
    });
    await clickButton('Закрыть');

    if (count1 && count2) {
        await goTo('Лаборатория');
        await clickButton('Генетик');
        await givePokemon(name);
        await givePokemon(name);
        await goTo(FAIR_LOCATION);
        return {};
    } else {
        if (count1 || count2) {
            await putInNurseryByName(name);
        }
        createWindow({text: `${name} ${letter} ${getClockText()}`})
        return { name };
    }
}

const UNOWN_TYPES = ['Нормальный', 'Огненный', 'Водный', 'Электрический', 'Травяной', 'Ледяной', 'Боевой', 'Ядовитый', 'Земляной', 'Летающий', 'Психический', 'Насекомый', 'Каменный', 'Призрачный', 'Драконий', 'Стальной', 'Тёмный'];

// 4 октября 2026 г. в 14:55
const lessWhen24Hours = (dateString) => {
    const match = dateString.match(
        /^(\d{1,2})\s+([а-яё]+)\s+(\d{4})\s+г.\s+в\s+(\d{1,2}):(\d{2})$/i
    );

    if (!match) {
        throw new Error(`Неверный формат даты: ${dateString}`);
    }

    const [, day, monthName, year, hours, minutes] = match;

    const months = {
        января: 0,
        февраля: 1,
        марта: 2,
        апреля: 3,
        мая: 4,
        июня: 5,
        июля: 6,
        августа: 7,
        сентября: 8,
        октября: 9,
        ноября: 10,
        декабря: 11,
    };

    const date = new Date(
        Number(year),
        months[monthName.toLowerCase()],
        Number(day),
        Number(hours),
        Number(minutes)
    );

    return Date.now() - date.getTime() < 24 * 60 * 60 * 1000;
};

const isCatchTimeCorrect = async () => {
    const text = document.querySelector('.animate-slide-up-fade div.mt-1 span.cursor-help .sr-only').textContent;
    // Пойман 4 октября 2026 г. в 14:55

    return lessWhen24Hours(text.replace('Пойман ', ''));
}

const tryGetUnown = async (type) => {
    await openNursery();
    const count = await takeFromNursery({
        name: type
    });
    await clickButton('Закрыть');
    if (count) {
        getPokemonInTeam(type).click();
        await waitForVisible('.MPT-nm');
        const isCorrect = await isCatchTimeCorrect();
        if (isCorrect) {
            await closeModal(type);
            return true;
        } else {
            await throwAway();
            const result = await tryGetUnown(type);
            return result;
        }
    }

    return false;
}

const STOCK = 10;

const goToWildHunt = async () => {
    await goTo('Дикая охота');
    await clickButton('Коллекционер Грей');
    console.log(getDialog().textContent)

    let commonTime = 30;

    if (isQuestOnCoolDown()) {
        const time = getWaitingTime();
        await goTo(FAIR_LOCATION);

        return { time };
    }

    if (isQuestInProgress()) {
        commonTime = getProgressingTime();
    } else {
        await takeTask('Дикая охота', true);
    }

    if (commonTime > STOCK) {
        await goTo('Склад');
        await sleep((commonTime - STOCK) * 60 * 1000);
        await stopBattle();

        await goTo('Дикая охота');
    }

    const start = Date.now();

    await checkUnown();

    for (let type of UNOWN_TYPES) {
        const isGet = await tryGetUnown(type);
        if (isGet) {
            await clickButton('Коллекционер Грей');
            await clickNextButton();
            getElementByText('.npc-link', 'Выбрать покемона', getDialog())?.click();
            await waitLoading();
            await sleep(SHORT_DELAY);
            //await selectPokemonByImgName(IMG_NAMES['Анноун'])
        }
    }

    const end = Date.now();

    await goTo('Склад');
    await sleep(STOCK * 60 * 1000 - (end - start));
    await stopBattle();

    await goTo('Дикая охота');
    await clickButton('Коллекционер Грей');
    await checkUnown();

    return {};
}

const fair = async ({fairGen = 30, currentLocation = getLocation()} = {}) => {
    while (true) {
        await waitLoading();
        await stopBattle();
        console.log('Fair', currentLocation)

        await goToFair();
        const {time: shootingTime} = await shootingRange();

        const {time: circusTime, name: circusName} = await goToCircus(fairGen);

        const {time: labTime, name: labName} = await goToLab(fairGen);

        const {time: wildHuntTime} = await goToWildHunt();

        if (typeof wildHuntTime !== 'number') {
            await fair({fairGen, currentLocation});
            break;
        }

        const name = circusName || labName;

        if (name && name in FAIR_POKEMON_LOCATION) {
            await goTo(FAIR_POKEMON_LOCATION[name]);
            await sleep(10 * 60 * 1000);
        } else {
            if (currentLocation !== getLocation()) {
                await goTo(currentLocation);
            }
            console.log(circusTime, labTime, shootingTime, wildHuntTime);
            const time = getTime(circusTime, labTime, shootingTime, wildHuntTime);
            createWindow({text: `${(time / 1000 / 60)} ${getClockText()}`})
            await sleep(time);
        }
    }
}