// Защита от детекта отсутствия тач-событий для Windows!!!
Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 0 });

// Добавляем пустые объекты тач-событий в окно, как у реального десктопного Chrome
if (!('ontouchstart' in window)) {
    window.ontouchstart = null;
}