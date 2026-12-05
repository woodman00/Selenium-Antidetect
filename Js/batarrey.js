// Эмуляция стабильной батареи ноутбука
if (navigator.getBattery) {
    const mockBattery = {
        charging: true,
        chargingTime: 0,
        dischargingTime: Infinity,
        level: 1.0,
        addEventListener: () => {}
    };
    navigator.getBattery = () => Promise.resolve(mockBattery);
}