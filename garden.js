const makeGarden = async (seeds = 'острое + острое + острое') => {
    await waitLoading();

    await goTo('Ягодный сад');

    await clickButton('Грядки');
    await waitForVisible('div.bg-bg-whitesmoke');

    while (getButton('Посадить')) {
        await clickButton('Посадить');
        while (!isTextContentIncludes('Посадить на грядку')) {
            await sleep(SHORT_DELAY);
        }

        for (let seed of seeds.split(' + ')) {
            if (!getButton(seed) || getButton(seed).disabled) {
                console.log('Нет семечка', seed);
                break;
            }
            await clickButton(seed);
        }
        await clickButton('Посадить', '.bg-greener');
        await sleep(SHORT_DELAY);
    }
}