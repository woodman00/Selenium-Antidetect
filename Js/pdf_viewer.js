// Синхронизируем статус PDF-просмотрщика со стандартным поведением Chrome
Object.defineProperty(navigator, 'pdfViewerEnabled', {
    get: () => true
});