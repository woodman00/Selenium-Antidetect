// Защита от детекта navigator.webdriver

// Просто удалить его через delete нельзя, сайт это заметит. Переопределяем геттер:
Object.defineProperty(navigator, 'webdriver', {
    get: () => undefined
});