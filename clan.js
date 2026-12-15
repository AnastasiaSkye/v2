const sec = 1000;
const min = 60 * sec;
const hour = 60 * min;

const SELECTED_QUEST = 'Победить 250 диких покемонов';

const TIME_PATTERN = /(?:(\d+)\s*ч)?\s*(?:(\d+)\s*мин)?/;

const getDelay = () => {
    const time = document.querySelector('span.ml-auto.bg-bg-subtle')?.textContent ??
        document.querySelector('span.bg-health-high.text-white').textContent.replace('новое через ', '');
    const [, hours = 0, minutes = 0] =
        time.match(TIME_PATTERN);
    // 1 ч 39 мин

    return hours * hour + (minutes + 1) * min;
};

/**
 * Запускает выбор квеста, когда срок предыдущего оканчивается, запускается повторно
 * @param {string} selectedQuest Квест который будет выбран в клане
 */
const getClanQuest = async (selectedQuest = SELECTED_QUEST) => {
    await sleep(LONG_DELAY);
    await waitLoading();

    while (true) {
        while (!getElementByText('.text-content-emphasis', 'Клан')) {
            await sleep(SHORT_DELAY);
        }
        await clickButton('Клан');

        while (!getElementByText('button', 'Задание')) {
            await sleep(SHORT_DELAY);
        }

        const selectQuestButton = document.querySelector('button[title="Выбрать задание клана"]');

        if (!selectQuestButton) {
            await clickButton('Задание');
            const delay = getDelay();
            await clickButton('Задание');

            await sleep(delay + 1000);
            continue;
        }

        selectQuestButton.click();
        await clickButton(selectedQuest);
        await clickButton('Взять');

        await sleep(7 * hour + 1000);
    }
};