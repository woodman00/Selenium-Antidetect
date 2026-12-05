// Настройка языков, полностью синхронизированная с локалью uk-UA
Object.defineProperty(navigator, 'languages', {
    get: () => ['uk-UA', 'uk', 'en-US', 'en', 'ru']
});