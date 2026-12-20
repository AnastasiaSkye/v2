const waitForInput = () => {
    return new Promise(resolve => {
        const fixed = document.createElement('div');
        fixed.className = 'fixed inset-0 z-40 m-auto h-fit max-h-[90dvh] w-full max-w-md border border-border-subtle bg-bg-default p-0 shadow-xl tablet:rounded-2xl scrollbar-hide animate-scale-in overflow-y-auto tablet:max-w-md';

        const div = document.createElement('div');
        div.className = 'flex flex-col gap-3 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-sm tablet:pb-4 tablet:text-[13px]';

        const form = document.createElement('form');
        form.className = 'flex flex-col gap-2 tablet:flex-row';

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'h-10 w-full min-w-0 rounded-md border border-border-field bg-bg-subtle px-2 font-mono text-base outline-none focus:bg-bg-default tablet:h-8 tablet:text-[13px]';
        input.placeholder = 'Введите массив ID покемонов'

        const button = document.createElement('button');
        button.className = 'inline-flex cursor-pointer items-center justify-center gap-2 align-middle border whitespace-nowrap text-center focus-visible:outline-none disabled:cursor-default disabled:border-border-disabled disabled:bg-none disabled:bg-bg-disabled disabled:text-content-disabled disabled:shadow-none disabled:[text-shadow:none] disabled:hover:border-border-disabled disabled:hover:text-content-disabled rounded-[5px] font-bold border-border-button text-content-emphasis bg-bg-button bg-linear-to-b from-button-top to-bg-button [text-shadow:0_1px_rgb(var(--button-top))] hover:border-content-hover hover:text-content-hover hover:to-bg-button-hover focus-visible:border-content-hover focus-visible:text-content-hover focus-visible:to-bg-button-hover shrink-0 px-3 py-2 text-sm tablet:py-1 tablet:text-xs'
        button.textContent = 'Продолжить';
        button.onclick = () => {
            const value = input.value;

            fixed.remove()
            resolve(value);
        }

        form.appendChild(input);
        form.appendChild(button);
        div.appendChild(form);
        fixed.appendChild(div);
        document.body.appendChild(fixed);
    });
}

const transfer = async () => {
    let pokemonList = [];
    const userValue = await waitForInput();

    try {
        pokemonList = JSON.parse(userValue);
    } catch {
        console.log('Некорректные данные');
        return;
    }

    await openSettings();
    await clickButton('Покемоны');
    getButton('Проверить награды').remove();
    while (!isTextContentIncludes('Перенос покемонов из Orthrus')) {
        await sleep(SHORT_DELAY);
    }

    console.log('Перенос', pokemonList.length, 'покемонов')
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