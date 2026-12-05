// Глубокая маскировка графического контекста WebGL
const originalGetSupportedExtensions = WebGLRenderingContext.prototype.getSupportedExtensions;
WebGLRenderingContext.prototype.getSupportedExtensions = function() {
    const ext = originalGetSupportedExtensions.apply(this);
    // Добавляем стандартное расширение отладки видеокарты, если его нет
    if (!ext.includes('WEBGL_debug_renderer_info')) {
        ext.push('WEBGL_debug_renderer_info');
    }
    return ext;
};