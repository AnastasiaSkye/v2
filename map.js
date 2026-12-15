{
    const SHORT_DELAY = 200;
    const LOADING_TEXT = [
        'Нет связи с игровым миром',
        'Соединение игровым сервером',
        'выбран'
    ];

    const IS_LOSE = 'Кого выпустить?';

    const BattleButtons = {
        CATCH: 'Поймать',
        INVENTORY: 'Инвентарь',
        REPLACE: 'Сменить',
        RUN_AWAY: 'Бежать',
        CONTINUE: 'Продолжить'
    };

    const sleep = ms => new Promise(r => setTimeout(r, ms));

    const getTextContent = (selector = 'body') => (
        document.querySelector(selector).textContent
    )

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

    const waitLoading = async () => {
        await sleep(SHORT_DELAY);
        while (LOADING_TEXT.some(el => isTextContentIncludes(el))) {
            await sleep(SHORT_DELAY);
        }
    }

    const isLose = () => (
        isTextContentIncludes(IS_LOSE)
    )

    const getSelectButtons = () => (
        Array.from(document.querySelectorAll('.border-map-card-edge .relative  div.grid button'))
    )

    const close = async () => {
        await clickButton(BattleButtons.CONTINUE);
    }

    const canClick = (name) => (
        getButton(name) && !getButton(name).disabled
    )

    const tryRunAway = async () => {
        while (!canClick(BattleButtons.CONTINUE)) {
            console.log('tryRunAway', canClick(BattleButtons.CONTINUE), canClick(BattleButtons.RUN_AWAY))

            if (canClick(BattleButtons.RUN_AWAY)) {
                await clickButton(BattleButtons.RUN_AWAY);
                await clickButton('Сбежать');
            }

            if (getButton(BattleButtons.TO_ATTACKS)) {
                await clickButton(BattleButtons.TO_ATTACKS);
            }

            await sleep(LONG_DELAY);
        }
        console.log('tryRunAway конец')
    }

    const getLocationBlock = () => document.querySelector('div.absolute.overflow-y-auto.z-20');

    const getLocation = () => getLocationBlock().querySelector('div:nth-child(1) > div').textContent;

    const getMoveButtons = () => Array.from(getLocationBlock().querySelectorAll('div:nth-child(2) > button'));

    //let map = [];
    let map = [
        {
            'id': 1,
            'name': 'Нью-Барк',
            'connections': [
                {
                    'label': 'Лаборатория Элма',
                    'targetId': null
                },
                {
                    'label': 'Маршрут 29',
                    'targetId': null
                },
                {
                    'label': 'Маршрут 27',
                    'targetId': 0
                },
                {
                    'label': 'Водопады Тодзё',
                    'targetId': 0
                }
            ]
        }
    ]
    let nextId = map.length + 1;

    const getMapLocation = (map, location) => (
        map.find(
            mapLocation =>
                mapLocation.name === location.name &&
                location.connections.some(({label}) => label === mapLocation.connections[0].label)
        )
    );

    const createMapLocation = () => {
        const name = getLocation();

        const location = {
            id: nextId,
            name,
            connections: getMoveButtons().map(button => ({
                label: button.textContent.trim(),
                targetId: null
            }))
        };

        if (!getMapLocation(map, location)) {
            nextId++;
        }

        return location;
    };

    //let previousLocation = createMapLocation();
    //map = [previousLocation];

    const getMoveButton = (label) => (
        getMoveButtons().find(button => button.textContent.trim() === label)
    );

    function findPath(map, start, to) {
        const queue = [
            {
                location: start,
                path: []
            }
        ];

        const visited = new Set([start.id]);

        while (queue.length > 0) {
            const { location, path } = queue.shift();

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

    const buildMap = async () => {
        let previousLocation = createMapLocation();

        if (!getMapLocation(map, previousLocation)) {
            console.log('Новая локация', JSON.stringify(previousLocation))
            map.push(previousLocation);
        }

        while (true) {
            try {
                await sleep(100);
                const mapLocation = getMapLocation(map, previousLocation);

                if (!mapLocation) {
                    throw new Error(`Location "${previousLocation.name}" not found in map`);
                }

                const unknownConnection = mapLocation.connections.find(
                    connection => connection.targetId === null
                );

                if (unknownConnection) {
                    console.log('unknownConnection', JSON.stringify(unknownConnection))
                    getMoveButton(unknownConnection.label).click();
                    await waitLoading();
                    await sleep(SHORT_DELAY);

                    const currentLocation = createMapLocation();

                    let currentMapLocation = getMapLocation(map, currentLocation);

                    if (!currentMapLocation) {
                        currentMapLocation = currentLocation;
                        map.push(currentMapLocation);
                    }

                    console.log('currentMapLocation', currentMapLocation)
                    unknownConnection.targetId = currentMapLocation.id;

                    previousLocation = currentMapLocation;

                    continue;
                }

                const locationWithUnknownConnection = map.find(
                    location =>
                        location.connections.some(
                            connection => connection.targetId === null
                        )
                );

                if (!locationWithUnknownConnection) {
                    break;
                }

                if (locationWithUnknownConnection.id === mapLocation.id) {
                    continue;
                }

                const path = findPath(
                    map,
                    mapLocation,
                    locationWithUnknownConnection.name
                );
                console.log('Путь до', locationWithUnknownConnection.name, path)

                if (!path) {
                    throw new Error(
                        `Cannot find path from ${mapLocation.name} to ${locationWithUnknownConnection.name}`
                    );
                }

                for (const label of path) {
                    const button = getMoveButton(label);

                    if (!button) {
                        throw new Error(
                            `Button "${label}" not found in "${getLocation()}"`
                        );
                    }

                    button.click();
                    await waitLoading();

                    if (label !== getLocation()) {
                        await sleep(LONG_DELAY);

                        if (label !== getLocation()) {
                            await tryRunAway();
                            await close();
                            button.click();

                            await waitLoading();
                        }
                    }
                }

                previousLocation = createMapLocation();
            } catch {
                console.log(JSON.stringify(map, null, 2));
                break;
            }
        }

        console.log(JSON.stringify(map, null, 2));
    };

    buildMap();
}