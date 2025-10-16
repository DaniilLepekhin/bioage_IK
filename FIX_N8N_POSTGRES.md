# Проблема с n8n и PostgreSQL

## Что сломалось

После удаления статистики из таблицы `n8n_insights_by_period`:
1. ✅ PostgreSQL работает (можно подключиться через `docker exec`)
2. ❌ n8n НЕ может подключиться к PostgreSQL
3. ❌ Проблема с Docker сетью между контейнерами

**Ошибка:** `Could not establish database connection within the configured timeout of 20,000 ms`

## Причина

Docker сеть `root_shared-backend` работает некорректно - контейнеры не могут общаться друг с другом через сеть.

## Решение

### Вариант 1: Перезапустить все контейнеры (БЕЗОПАСНО)

```bash
ssh root@31.128.36.81

cd /root

# Остановить все
docker compose down

# Проверить что все остановлено
docker ps -a

# Запустить заново
docker compose up -d

# Проверить логи
docker logs --tail 50 root-n8n-1
```

### Вариант 2: Пересоздать Docker сеть (БОЛЕЕ РАДИКАЛЬНО)

```bash
ssh root@31.128.36.81

cd /root

# Остановить все контейнеры
docker compose down

# Удалить сеть
docker network rm root_shared-backend

# Пересоздать всё
docker compose up -d

# Проверить статус
docker ps
docker logs --tail 50 root-n8n-1
```

### Вариант 3: Проверить и исправить docker-compose.yml

Возможно проблема в конфигурации. Проверьте что в файле `/root/docker-compose.yml`:

1. Все сервисы (postgres, n8n, metabase, pgadmin) имеют:
```yaml
networks:
  - shared-backend
```

2. В конце файла определена сеть:
```yaml
networks:
  shared-backend:
    driver: bridge
```

### Вариант 4: Использовать host.docker.internal (ВРЕМЕННОЕ РЕШЕНИЕ)

Если сеть не работает, можно изменить подключение n8n к postgres через host:

```bash
ssh root@31.128.36.81

# Отредактировать docker-compose.yml
nano /root/docker-compose.yml

# В секции n8n environment изменить:
# - DB_POSTGRESDB_HOST=postgres
# на:
# - DB_POSTGRESDB_HOST=host.docker.internal
# И добавить extra_hosts:
#   extra_hosts:
#     - "host.docker.internal:host-gateway"

# Перезапустить
cd /root
docker compose restart n8n
```

## Проверка после исправления

```bash
# Проверить что все контейнеры запущены
docker ps

# Проверить логи n8n (не должно быть ошибок подключения)
docker logs --tail 50 root-n8n-1

# Проверить что n8n подключился к БД
docker logs root-n8n-1 | grep -i "Editor is now accessible"

# Проверить сеть
docker network inspect root_shared-backend

# Проверить подключение из n8n к postgres
docker exec root-n8n-1 ping -c 2 postgres
```

## РЕКОМЕНДАЦИЯ

**Выполните Вариант 1** - это самый безопасный способ:

```bash
ssh root@31.128.36.81
cd /root && docker compose down && sleep 5 && docker compose up -d
```

Это остановит все контейнеры и запустит их заново с правильной конфигурацией сети.

## Почему это произошло

Когда мы перезапускали postgres и n8n по отдельности (`docker restart`), Docker сеть могла повредиться или контейнеры не переподключились правильно к сети.

**Всегда лучше использовать `docker compose` для управления связанными контейнерами**, а не перезапускать их по отдельности.
