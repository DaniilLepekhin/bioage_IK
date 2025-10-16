# Инструкция по обновлению файлов на сервере

Сервер закрывает автоматические SSH подключения. Загрузите файлы вручную:

## Способ 1: Через терминал вручную

```bash
# 1. Подключитесь к серверу
ssh root@31.128.36.81
# Пароль: SV%4Kul%tn

# 2. Перейдите в директорию проекта
cd /root/bioage-webapp

# 3. Скопируйте содержимое index.html и styles-adaptive.css из локальных файлов
# Используйте nano или vim для редактирования
nano index.html
nano styles-adaptive.css

# 4. Пересоберите Docker контейнер
docker-compose down
docker-compose up -d --build

# 5. Проверьте что контейнер запущен
docker ps
```

## Способ 2: Через SCP GUI (например Cyberduck, FileZilla)

1. Подключитесь к серверу:
   - Host: 31.128.36.81
   - User: root
   - Password: SV%4Kul%tn
   - Port: 22

2. Перейдите в `/root/bioage-webapp/`

3. Загрузите файлы:
   - index.html
   - styles-adaptive.css

4. Подключитесь по SSH и выполните:
```bash
cd /root/bioage-webapp
docker-compose down
docker-compose up -d --build
```

## Локальные файлы готовы к загрузке:
- `/Users/daniillepekhin/My Python/egiazarova/bioage_webapp/index.html`
- `/Users/daniillepekhin/My Python/egiazarova/bioage_webapp/styles-adaptive.css`

## Что исправлено:

1. **Книга позиционируется относительно кнопки** - `position: absolute` + `top: calc(100% + 5px)`
2. **Книга накладывается на birthday-form** - `overflow: visible`
3. **Структура HTML изменена** - книга и свечи внутри birthday-form
4. **Свечи по диагонали** - новые позиции с `top: calc(100% + Npx)`
5. **Версия кеша обновлена** - v=1760024200
