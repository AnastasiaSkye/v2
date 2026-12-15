const sleep = ms => new Promise(r => setTimeout(r, ms));

const isTextContentIncludes = (text) => (
    document.querySelector('body').textContent.includes(text)
)

const getElementByText = (selector, text, el = document) => {
    return Array.from(el.querySelectorAll(selector))
        .find(el => el.textContent.includes(text));
}

const getButton = (name, selector = '') => (
    getElementByText(`button${selector}`, name)
)

const clickButton = async (name, selector) => {
    while (!getButton(name, selector) || getButton(name, selector).disabled) {
        await sleep(SHORT_DELAY);
    }
    getButton(name, selector).click();
    console.log('clickButton', name);
    await sleep(SHORT_DELAY);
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

const fillInput = ({placeholder, ariaLabel, text}) => {
    const selector = placeholder ? `[placeholder="${placeholder}"]` : `[aria-label="${ariaLabel}"]`
    const input = document.querySelector(`input${selector}`);
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(input, text)

    const event = new Event('input', { bubbles: true});
    input.dispatchEvent(event);
}

const clickAriaLabel = async (name) => {
    await waitForVisible(`button[aria-label="${name}"]`);
    document.querySelector(`button[aria-label="${name}"]`).click();
    console.log('clickAriaLabel', name);
    await sleep(SHORT_DELAY);
}

const getSvgAriaLabel = (el = document) => (
    el.querySelector('svg').getAttribute('aria-label')
)

const playErrorAlert = () => {
    new Audio('https://cdn.freesound.org/previews/770/770227_6998976-lq.mp3').play();
}

const playNewMessageAlert = () => {
    new Audio('https://cdn.freesound.org/previews/201/201159_3659362-lq.mp3').play();
}