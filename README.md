# ОПСГО — правила для сотрудников госорганизаций

Исходники публичной страницы правил и Apps Script.

## Ссылки
- Страница: https://vadim90700.github.io/opsgo-forum-rules/
- Google-таблица: https://docs.google.com/spreadsheets/d/1Hr3c3BcW8PHpIVfp0Fh3jMHaZgPZPk7wTgpT8A8qjzw/edit
- Веб-приложение Apps Script: https://script.google.com/macros/s/AKfycbwFdncxLMsno00RRcygczsgAQTovOv2UIpcd9dIMC1PTVeq2rTp1AZ06TlqaDg_cKnlZQ/exec

## Файлы
- `index.html` — оформление и отображение текста, загружаемого из Google Sheets.
- `Code.gs` — JSON/JSONP API для таблицы.

## Структура таблицы
- `Шапка и подпись`: название, преамбула и подпись в ячейках B1:B3.
- `Закон`: A — глава, B — название главы, C — номер статьи, D — заголовок, E — текст, F — наказание, G — пояснение.

Сайт загружает актуальные данные из таблицы; тестовые строки «трататата» и «биба / боба» игнорируются. Сейчас опубликованы 5 глав, 57 статей и 16 пояснений.
