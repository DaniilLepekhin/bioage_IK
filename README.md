# BioAge Web App - Telegram Mini App

Telegram WebApp для определения биологического возраста и нумерологического анализа.

## 🚀 Описание

Интерактивное приложение "Книга о Тебе", которое:
- Определяет биологический возраст через тест из 12 вопросов
- Проводит нумерологический анализ по дате рождения
- Предлагает решение через умное кольцо KOD

## 📊 Система оценки

- **A (лучший ответ):** 0 баллов
- **B (средний ответ):** 1.5 балла
- **C (худший ответ):** 2.5 балла

**Формула:**
```
biologicalAge = calendarAge + totalPoints
```

Диапазон: от 0 (идеально) до 30 баллов (критично)

## 🛠 Технологии

- Vanilla JavaScript
- CSS3 с анимациями
- Telegram WebApp SDK
- Docker + Nginx
- Traefik (reverse proxy)

## 📁 Структура проекта

```
.
├── index.html          # Главная страница
├── app.js             # Логика приложения
├── styles.css         # Стили и анимации
├── assets/            # Изображения и ресурсы
├── Dockerfile         # Docker образ
├── docker-compose.yml # Docker Compose конфигурация
└── nginx.conf         # Nginx конфигурация
```

## 🚀 Развертывание

### Локально

```bash
# Открыть index.html в браузере
open index.html
```

### Docker

```bash
# Собрать и запустить
docker-compose up -d --build

# Остановить
docker-compose down
```

### На сервере

```bash
# Скопировать файлы
scp -r * root@server:/root/bioage-webapp/

# Пересобрать контейнер
ssh root@server "cd /root/bioage-webapp && docker compose down && docker compose up -d --build"
```

## 🌐 Доступ

**Production:** https://bioageik.daniillepekhin.com

## 📝 Особенности

- ✅ Полноэкранный режим в Telegram
- ✅ Тактильная обратная связь (Haptic Feedback)
- ✅ Адаптивный дизайн
- ✅ Анимации перелистывания страниц
- ✅ Видео-плейсхолдеры для контента
- ✅ Кеш-бастинг для обновлений

## 🔧 Обновление версий

При изменении CSS или JS файлов обновите версию в `index.html`:

```html
<link rel="stylesheet" href="styles.css?v=TIMESTAMP">
<script src="app.js?v=TIMESTAMP"></script>
```

## 📄 Лицензия

Proprietary - All rights reserved
