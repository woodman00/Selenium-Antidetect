// Эмуляция размеров экрана реального пользователя (FullHD 1920x1080)

// 1. Физические размеры самого монитора
Object.defineProperty(window.screen, 'width', { get: () => 1920 });
Object.defineProperty(window.screen, 'height', { get: () => 1080 });

// 2. Доступная область экрана (минус панель задач Windows или док-бар MacOS)
Object.defineProperty(window.screen, 'availWidth', { get: () => 1920 });
Object.defineProperty(window.screen, 'availHeight', { get: () => 1040 }); // 40px резервируем под панель задач

// 3. Внешние размеры окна браузера (включая рамки окна и вкладки)
Object.defineProperty(window, 'outerWidth', { get: () => 1920 });
Object.defineProperty(window, 'outerHeight', { get: () => 1040 });

// 4. Внутренние размеры вкладки (область рендеринга самого сайта)
Object.defineProperty(window, 'innerWidth', { get: () => 1920 });
Object.defineProperty(window, 'innerHeight', { get: () => 930 }); // Минус высота шапки браузера со вкладками

// 5. Цветопередача (у ботов часто сбрасывается в 0 или имеет странные значения)
Object.defineProperty(window.screen, 'colorDepth', { get: () => 24 });
Object.defineProperty(window.screen, 'pixelDepth', { get: () => 24 });