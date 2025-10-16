# Ручной деплой - сервер закрывает автоматические подключения

Сервер блокирует подключения от автоматизированных скриптов (вероятно fail2ban).

## Вариант 1: Подключитесь со своего компьютера

Откройте терминал на своем компьютере и выполните:

```bash
# 1. Загрузите файлы
scp "/Users/daniillepekhin/My Python/egiazarova/bioage_webapp/index.html" root@31.128.36.81:/root/bioage-webapp/
scp "/Users/daniillepekhin/My Python/egiazarova/bioage_webapp/styles-adaptive.css" root@31.128.36.81:/root/bioage-webapp/

# 2. Подключитесь по SSH
ssh root@31.128.36.81
# Пароль: SV%4Kul%tn

# 3. Перезапустите Docker
cd /root/bioage-webapp
docker-compose down
docker-compose up -d --build
docker ps
```

## Вариант 2: Через SFTP клиент (проще)

1. Установите FileZilla, Cyberduck или WinSCP
2. Подключитесь:
   - Host: 31.128.36.81
   - User: root
   - Password: SV%4Kul%tn
   - Port: 22
3. Перейдите в `/root/bioage-webapp/`
4. Загрузите файлы:
   - `index.html`
   - `styles-adaptive.css`
5. Подключитесь по SSH через терминал и выполните:
```bash
cd /root/bioage-webapp
docker-compose up -d --build
```

## Вариант 3: Копирование через буфер обмена

Если ничего не работает, подключитесь по SSH вручную и скопируйте файлы:

```bash
ssh root@31.128.36.81
cd /root/bioage-webapp

# Для index.html
cat > index.html << 'EOF'
[скопировать содержимое index.html сюда]
EOF

# Для styles-adaptive.css
cat > styles-adaptive.css << 'EOF'
[скопировать содержимое styles-adaptive.css сюда]
EOF

# Перезапустить
docker-compose down
docker-compose up -d --build
```

## Что изменено в файлах:

### styles-adaptive.css:
- **Базовая позиция книги**: `top: calc(100% - 80px)` - накладывается на форму
- **На ПК (768px+)**: `top: calc(100% - 120px)` - еще ниже, больше наложение
- **Свечи также подняты**: отрицательные значения для наложения на форму
- **overflow: visible** в `.birthday-form` - позволяет наложение

### index.html:
- **Книга и свечи перемещены внутрь birthday-form** - после кнопки
- **Версия кеша**: v=1760024220

## Проблема с сервером:

Сервер закрывает соединение с ошибкой "Connection closed by 31.128.36.81 port 22".
Это происходит даже после 120 секунд ожидания.

Возможные причины:
1. fail2ban заблокировал IP
2. Firewall правило
3. Проблема с SSH конфигурацией
4. DenyHosts или аналог

Решение: подключайтесь вручную со своего компьютера/браузера.
