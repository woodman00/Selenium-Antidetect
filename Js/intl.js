// Маскируем локаль и таймзону под нужный регион (например, США/Нью-Йорк)
// Если используешь прокси другой страны — меняй 'America/New_York' и 'en-US' на свои
const targetTimeZone = 'Europe/Kyiv'; // Официальный идентификатор IANA для Киева
const targetLocale = 'uk-UA';

const originalDateTimeFormat = Intl.DateTimeFormat;
Intl.DateTimeFormat = function(...args) {
    const format = new originalDateTimeFormat(...args);
    const originalResolvedOptions = format.resolvedOptions;
    
    format.resolvedOptions = function() {
        const options = originalResolvedOptions.apply(this);
        options.timeZone = targetTimeZone;
        options.locale = targetLocale;
        return options;
    };
    return format;
};