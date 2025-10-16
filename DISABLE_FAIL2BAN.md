# Как отключить блокировку fail2ban на время деплоя

## Вариант 1: Временно отключить fail2ban (РЕКОМЕНДУЕТСЯ)

Подключитесь к серверу и выполните:

```bash
ssh root@31.128.36.81
# Пароль: U3S%fZ(D2cru

# Остановить fail2ban на 10 минут
sudo systemctl stop fail2ban

# Очистить все баны
sudo fail2ban-client unban --all

# Проверить что остановлен
sudo systemctl status fail2ban
```

После этого у меня будет 10 минут чтобы загрузить файлы.

**После деплоя запустите обратно:**
```bash
sudo systemctl start fail2ban
```

---

## Вариант 2: Добавить ваш IP в whitelist (ЛУЧШЕ)

Ваш текущий IP: **109.235.48.181**

```bash
ssh root@31.128.36.81

# Отредактировать конфиг fail2ban
sudo nano /etc/fail2ban/jail.local

# Добавьте в секцию [DEFAULT] или в [sshd]:
ignoreip = 127.0.0.1/8 ::1 109.235.48.181

# Или создайте файл если его нет:
sudo bash -c 'cat > /etc/fail2ban/jail.local << EOF
[DEFAULT]
ignoreip = 127.0.0.1/8 ::1 109.235.48.181

[sshd]
enabled = true
ignoreip = 127.0.0.1/8 ::1 109.235.48.181
EOF'

# Перезапустить fail2ban
sudo systemctl restart fail2ban

# Проверить конфигурацию
sudo fail2ban-client get sshd ignoreip
```

---

## Вариант 3: Увеличить лимиты fail2ban

```bash
ssh root@31.128.36.81

# Отредактировать конфиг
sudo nano /etc/fail2ban/jail.d/defaults-debian.conf

# Или для sshd:
sudo nano /etc/fail2ban/jail.d/sshd.conf

# Измените параметры:
[sshd]
enabled = true
maxretry = 50        # Увеличить с 5 до 50
findtime = 600       # 10 минут
bantime = 300        # Бан на 5 минут вместо часа

# Перезапустить
sudo systemctl restart fail2ban
```

---

## Вариант 4: Полностью отключить fail2ban для SSH

```bash
ssh root@31.128.36.81

# Отключить jail для sshd
sudo fail2ban-client stop sshd

# Или полностью отключить fail2ban
sudo systemctl disable fail2ban
sudo systemctl stop fail2ban
```

---

## Вариант 5: Очистить текущие баны и проверить логи

```bash
ssh root@31.128.36.81

# Разбанить все IP
sudo fail2ban-client unban --all

# Разбанить конкретный IP
sudo fail2ban-client set sshd unbanip 109.235.48.181

# Проверить список забаненных IP
sudo fail2ban-client status sshd

# Посмотреть логи fail2ban
sudo tail -50 /var/log/fail2ban.log

# Посмотреть правила iptables
sudo iptables -L -n | grep 109.235.48
```

---

## БЫСТРОЕ РЕШЕНИЕ (30 секунд):

```bash
ssh root@31.128.36.81
sudo systemctl stop fail2ban && sudo iptables -F && echo "Готово! Загружайте файлы."
```

После деплоя:
```bash
sudo systemctl start fail2ban
```

---

## После выполнения одного из вариантов

Сообщите мне, и я сразу загружу файлы на сервер.
