// Прячем следы модификации функций JavaScript
// Этот скрипт заставляет все наши фейковые функции прикинуться "родными" (native code)

const originalToString = Function.prototype.toString;

Function.prototype.toString = function() {
    if (this === Function.prototype.toString) return originalToString.apply(this);
    
    // Если имя функции содержит признаки наших подмен или геттеров
    if (this.name === 'get' || this.name === 'getParameter' || this.name === 'query') {
        return `function ${this.name}() { [native code] }`;
    }
    
    return originalToString.apply(this);
};