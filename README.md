<div align="center">

# 🥷 Stealth Kit

**Модульный набор stealth-скриптов для Selenium**

Убирает признаки headless-режима, выравнивает fingerprint с реальным
пользователем и закрывает самые частые капканы антибот-защит.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Selenium](https://img.shields.io/badge/Selenium-%E2%9C%93-43B02A)](https://www.selenium.dev)
[![Python](https://img.shields.io/badge/Python-%E2%9C%93-3776AB)](https://www.python.org)
[![Java](https://img.shields.io/badge/Java-%E2%9C%93-ED8B00)](https://www.java.com)
[![Chrome](https://img.shields.io/badge/Chrome-%E2%9C%93-4285F4)](https://www.google.com/chrome)

</div>

---

## 🎯 Зачем это

Современные антибот-системы (Cloudflare, DataDome, Akamai, PerimeterX)
проверяют не один флаг, а **сотни сигналов**: свойства `navigator`,
рендеринг Canvas, параметры WebGL, поведение батареи, таймзону и так далее.

Любой рассинхрон — например, `user_agent` говорит «Windows», а таймзона —
«Asia/Yekaterinburg», или `navigator.plugins` заполнен, а `pdfViewerEnabled`
равен `false` — это мгновенный триггер.

**Stealth Kit** — это коллекция небольших независимых модулей, каждый из
которых закрывает одну конкретную утечку. Их можно использовать по
отдельности или все вместе через точку входа.

> ⚠️ **Проект предназначен только для Selenium.** Все модули написаны как
> JS-скрипты и внедряются в браузер через CDP-команду
> `Page.addScriptToEvaluateOnNewDocument`. Они рассчитаны на Chrome/Chromium,
> запущенный под управлением Selenium WebDriver (Python, Java или C#).
> Для Puppeteer и Playwright используйте специализированные плагины —
> здесь они **не поддерживаются**.

---

## 🧩 Модули

### 🪪 Идентичность браузера

| Модуль | Что делает | Зачем |
| :--- | :--- | :--- |
| **`webdriver.js`** | Убирает `navigator.webdriver` | Флаг автоматизации, самый очевидный маркер бота |
| **`user_agent.js`** | Подменяет `userAgent` на уровне JS | Cloudflare и др. сверяют UA из заголовков с `navigator.userAgent`. Рассинхрон = бан |
| **`languages.js`** | Имитирует `navigator.languages` | У ботов часто пустой массив или только `["en-US"]` |
| **`intl.js`** | Синхронизирует `Intl.DateTimeFormat().timeZone` с IP | Прокси из США + таймзона сервера из РФ = палево |

### 🖥️ Железо и экран

| Модуль | Что делает | Зачем |
| :--- | :--- | :--- |
| **`hardware.js`** | Правдоподобные `hardwareConcurrency`, `deviceMemory`, `vendor` GPU | В headless — 1 ядро и `SwiftShader`, как у VPS |
| **`screen.js`** | Реалистичные `screen.width/height`, `colorDepth` | Стандартные 800×600 — красный флаг |
| **`webgl_vendor.js`** | Правдоподобные `UNMASKED_VENDOR_WEBGL` / `RENDERER` | Тесты вытаскивают `Mesa`, `SwiftShader`, `llvmpipe` — это бан |
| **`canvas_noise.js`** | Добавляет минимальный шум в Canvas-отпечаток | Одинаковый хеш у всех ботов = аномалия. Один пиксель на 0.00001% — уже уникально |

### 🧠 Поведение и фичи

| Модуль | Что делает | Зачем |
| :--- | :--- | :--- |
| **`plugins.js`** | Реалистичный `navigator.plugins` | В headless Chrome — пустой массив |
| **`plugin_mime.js`** | Заполняет `navigator.mimeTypes` | Плагины есть, а MIME-типы пустые — несостыковка |
| **`pdf_viewer.js`** | Форсит `navigator.pdfViewerEnabled = true` | В headless Chrome он `false` при наличии PDF-плагина — противоречие |
| **`permissions.js`** | `Notification.permission = "prompt"` | У ботов `"denied"` — сразу палит |
| **`touch.js`** | Реалистичный `navigator.maxTouchPoints` | На десктопе без сенсора — `0`, но **обязан существовать** |
| **`battery.js`** | Имитирует `navigator.getBattery()` на 100% | В Docker/VPS метод выдаёт `charging: true`, `level: 1.0` — аномалия |

### 🌐 Сеть и runtime

| Модуль | Что делает | Зачем |
| :--- | :--- | :--- |
| **`network.js`** | Заполняет `navigator.connection` | У Selenium объект пустой или `"unknown"` |
| **`chrome_runtime.js`** | Восстанавливает `window.chrome` | Selenium режет `chrome.runtime`, `chrome.loadTimes` и т.д. |

### 🔒 Маскировка самого вмешательства

| Модуль | Что делает | Зачем |
| :--- | :--- | :--- |
| **`toString.js`** | Маскирует подменённые функции под `[native code]` | Антибот вызывает `fn.toString()` — иначе видит весь твой код |

## 🚀 Установка

```bash
git clone https://github.com/woodman00/Selenium-Antidetect.git