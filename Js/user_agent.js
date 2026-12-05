// Полная маскировка под Windows 10 / Chrome 148 в JS-объектах
const fakeUA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36";

Object.defineProperty(navigator, 'userAgent', { get: () => fakeUA });
Object.defineProperty(navigator, 'appVersion', { get: () => fakeUA.replace("Mozilla/", "") });

// Маскируем новые Client Hints, чтобы они не выдали реальный Linux / Arch
if (navigator.userAgentData) {
    const mockData = {
        brands: [
            { brand: 'Not A(Automated-Brand', version: '99' },
            { brand: 'Google Chrome', version: '148' },
            { brand: 'Chromium', version: '148' }
        ],
        mobile: false,
        platform: 'Windows'
    };
    
    Object.defineProperty(navigator, 'userAgentData', { get: () => mockData });
}