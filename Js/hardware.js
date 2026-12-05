// Эмуляция характеристик реального ПК

// Подменяем количество ядер процессора (ставим 8)
Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8 });

// Подменяем объем оперативной памяти (ставим 8 ГБ)
Object.defineProperty(navigator, 'deviceMemory', { get: () => 8 });

// Маскируем WebGL (видеокарту), чтобы скрыть серверный рендеринг
const getParameter = WebGLRenderingContext.prototype.getParameter;
WebGLRenderingContext.prototype.getParameter = function(parameter) {
    // 37445 — это код для UNMASKED_VENDOR_WEBGL (производитель)
    if (parameter === 37445) return 'Intel Inc.';
    // 37446 — это код для UNMASKED_RENDERER_WEBGL (модель видеокарты)
    if (parameter === 37446) return 'Intel(R) Iris(TM) Plus Graphics 640';
    
    return getParameter.apply(this, arguments);
};