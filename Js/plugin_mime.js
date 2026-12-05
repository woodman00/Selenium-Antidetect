// Эмулируем MIME-типы для PDF, чтобы плагины выглядели живыми
const mockMimeTypes = [
    { type: 'application/pdf', suffixes: 'pdf', description: 'Portable Document Format', enabledPlugin: navigator.plugins['PDF Viewer'] },
    { type: 'text/pdf', suffixes: 'pdf', description: 'Portable Document Format', enabledPlugin: navigator.plugins['Chrome PDF Viewer'] }
];

Object.defineProperty(navigator, 'mimeTypes', {
    get: () => {
        const mimeList = Object.create(MimeTypeArray.prototype);
        mockMimeTypes.forEach((m, index) => {
            const mime = Object.create(MimeType.prototype);
            Object.assign(mime, m);
            mimeList[index] = mime;
            mimeList[m.type] = mime;
        });
        Object.defineProperty(mimeList, 'length', { get: () => mockMimeTypes.length });
        return mimeList;
    }
});