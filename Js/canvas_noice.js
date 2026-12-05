// Защита от детекта Canvas Fingerprint через добавление микро-шума
const originalGetImageData = CanvasRenderingContext2D.prototype.getImageData;

CanvasRenderingContext2D.prototype.getImageData = function(x, y, w, h) {
    const imageData = originalGetImageData.apply(this, arguments);
    const data = imageData.data;
    
    // Слегка шумим в самом первом пикселе (изменяем синий канал на единицу)
    // Этого достаточно, чтобы полностью изменить хэш картинки для антифрода
    if (data.length > 2) {
        data[2] = data[2] + (Math.random() > 0.5 ? 1 : -1);
    }
    
    return imageData;
};