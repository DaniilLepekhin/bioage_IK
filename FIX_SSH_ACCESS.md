# Исправление SSH доступа к серверу 31.128.36.81

## Проблема
Сервер закрывает соединение с ошибкой:
```
kex_exchange_identification: Connection closed by remote host
Connection closed by 31.128.36.81 port 22
```

Это происходит ДО этапа аутентификации, что означает **блокировку на уровне сервера**.

## Ваш текущий IP: 109.235.48.181

## Возможные причины и решения:

### 1. Fail2ban заблокировал IP (НАИБОЛЕЕ ВЕРОЯТНО)

Fail2ban блокирует IP после нескольких неудачных попыток подключения.

**Решение - подключитесь с другого устройства или сети:**

```bash
# С другого компьютера/телефона через мобильный интернет подключитесь:
ssh root@31.128.36.81

# Проверьте fail2ban
sudo fail2ban-client status sshd

# Разблокируйте ваш IP
sudo fail2ban-client set sshd unbanip 109.235.48.181

# Или полностью очистите бан-лист
sudo fail2ban-client unban --all

# Перезапустите fail2ban
sudo systemctl restart fail2ban
```

### 2. Проверьте /etc/hosts.deny

```bash
# Подключитесь с другого IP и проверьте:
cat /etc/hosts.deny

# Если там есть ваш IP или "sshd: ALL", удалите строку:
sudo nano /etc/hosts.deny
```

### 3. Проверьте iptables/firewall

```bash
# Проверьте правила iptables
sudo iptables -L -n -v | grep 109.235.48.181

# Удалите блокировку если есть
sudo iptables -D INPUT -s 109.235.48.181 -j DROP

# Или очистите все правила INPUT (ОСТОРОЖНО!)
sudo iptables -F INPUT
```

### 4. Проверьте SSH конфигурацию сервера

```bash
# Проверьте MaxStartups и другие лимиты
sudo cat /etc/ssh/sshd_config | grep -i "maxstartups\|maxsessions"

# Если слишком низкие значения, увеличьте:
sudo nano /etc/ssh/sshd_config
# MaxStartups 10:30:60
# MaxSessions 10

sudo systemctl restart sshd
```

### 5. Проверьте логи на сервере

```bash
# Подключитесь с другого IP и проверьте логи:
sudo tail -100 /var/log/auth.log | grep -i "109.235.48.181"
sudo tail -100 /var/log/fail2ban.log | grep -i "109.235.48.181"
sudo journalctl -u sshd -n 100 | grep -i "109.235.48.181"
```

## БЫСТРОЕ РЕШЕНИЕ:

1. **Используйте телефон/другой компьютер** с другим IP
2. Подключитесь по SSH: `ssh root@31.128.36.81`
3. Выполните одну команду:
```bash
sudo fail2ban-client unban --all && sudo systemctl restart fail2ban && echo "IP разблокирован"
```

## После разблокировки:

Сразу загрузите файлы на сервер:
```bash
scp "/Users/daniillepekhin/My Python/egiazarova/bioage_webapp/index.html" root@31.128.36.81:/root/bioage-webapp/
scp "/Users/daniillepekhin/My Python/egiazarova/bioage_webapp/styles-adaptive.css" root@31.128.36.81:/root/bioage-webapp/

ssh root@31.128.36.81 "cd /root/bioage-webapp && docker-compose up -d --build"
```

## Альтернатива - VPN

Если проблема повторяется, используйте VPN чтобы изменить IP:
- Подключитесь к VPN
- Попробуйте снова подключиться к серверу
