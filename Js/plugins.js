// Имитицация стандартых плагинов


// Имитируем наличие стандартных плагинов, как у реального пользователя Chrome
// Мы создаем фейковые объекты, которые ведут себя как настоящие плагины

const mockPlugins = [
    { name: 'PDF Viewer', filename: 'internal-pdf-viewer', description: 'Portable Document Format' },
    { name: 'Chrome PDF Viewer', filename: 'mhjfbmdgcfjbbpaeojofoofgbbgdgkla', description: 'Chromium PDF Viewer' }
];

// Переопределяем navigator.plugins
Object.defineProperty(navigator, 'plugins', {
    get: () => {
        const pluginsList = Object.create(PluginArray.prototype);
        mockPlugins.forEach((p, index) => {
            const plugin = Object.create(Plugin.prototype);
            Object.assign(plugin, p);
            pluginsList[index] = plugin;
            pluginsList[p.name] = plugin;
        });
        Object.defineProperty(pluginsList, 'length', { get: () => mockPlugins.length });
        return pluginsList;
    }
});