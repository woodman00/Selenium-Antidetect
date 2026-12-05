// Эмуляция сетевого окружения реального Chrome на Windows
(() => {
    // Создаем структуру, полностью идентичную десктопному NetworkInformation
    const connectionMock = {
        backgroundSync: true,
        downlink: 10,           // Скорость соединения (10 Мбит/с)
        effectiveType: '4g',     // На десктопном Chrome на Windows всегда пишется '4g' для быстрого интернета
        rtt: 50,                // Реалистичный пинг до ближайшего узла (50 мс)
        saveData: false,
        onchange: null
    };

    // Чтобы сайт не заметил подвоха через проверку прототипов,
    // привязываем свойства к родному интерфейсу NetworkInformation, если он есть
    const proto = window.NetworkInformation ? window.NetworkInformation.prototype : Object.prototype;

    for (const key in connectionMock) {
        try {
            Object.defineProperty(navigator.connection || proto, key, {
                get: () => connectionMock[key],
                configurable: true,
                enumerable: true
            });
        } catch (e) {
            // Защита на случай, если какие-то свойства уже жестко заблокированы браузером
        }
    }

    // Добавляем пустые заглушки для методов подписки на события сети
    if (navigator.connection) {
        navigator.connection.addEventListener = () => {};
        navigator.connection.removeEventListener = () => {};
        navigator.connection.dispatchEvent = () => true;
    }
})();