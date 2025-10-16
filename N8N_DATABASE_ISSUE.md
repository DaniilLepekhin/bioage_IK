# Проблема с базой данных n8n

## Найденная проблема

Таблица `n8n_insights_by_period` хранит **метрики и статистику выполнения workflow** в n8n:

- **metaId** - ID workflow (связь с таблицей `n8n_insights_metadata`)
- **type** - тип метрики (например: 1 = количество выполнений, 2 = время выполнения, etc)
- **value** - значение метрики (INTEGER, макс 2,147,483,647)
- **periodUnit** - единица периода (0 = час, 1 = день, 2 = месяц)
- **periodStart** - начало периода

## Проблема

Workflow **"Рассылка в клубе"** (metaId=35) накопил огромное количество выполнений:

- **3 мая 2025, 07:00**: 1,800,079,824 выполнений за час
- **3 мая 2025, 06:00**: 162,060,470 выполнений за час

Это близко к лимиту INTEGER (2,147,483,647), что вызывает ошибку:
```
ERROR: integer out of range
```

## Что происходит

n8n пытается суммировать статистику и добавить новые значения:
```sql
ON CONFLICT("metaId", "type", "periodUnit", "periodStart")
DO UPDATE SET value = n8n_insights_by_period.value + excluded.value
```

Когда сумма превышает 2 млрд - происходит ошибка переполнения.

## Возможные причины больших значений

1. **Бесконечный цикл** в workflow "Рассылка в клубе"
2. **Очень частые запуски** (каждую миллисекунду)
3. **Некорректная логика подсчета** метрик в n8n
4. **Накопление за длительный период** без очистки

## Решения

### Вариант 1: Удалить старую статистику (БЫСТРО)

```bash
ssh root@31.128.36.81

# Удалить проблемные записи
docker exec postgres psql -U postgres -d n8n -c "
DELETE FROM n8n_insights_by_period
WHERE value > 100000000;
"

# Или удалить всю статистику старше 30 дней
docker exec postgres psql -U postgres -d n8n -c "
DELETE FROM n8n_insights_by_period
WHERE \"periodStart\" < NOW() - INTERVAL '30 days';
"

# Перезапустить n8n
docker restart root-n8n-1
```

### Вариант 2: Изменить тип колонки на BIGINT (ПРАВИЛЬНО)

```bash
ssh root@31.128.36.81

# Изменить тип value на bigint (макс 9,223,372,036,854,775,807)
docker exec postgres psql -U postgres -d n8n -c "
ALTER TABLE n8n_insights_by_period
ALTER COLUMN value TYPE bigint;
"

# Перезапустить n8n
docker restart root-n8n-1
```

### Вариант 3: Отключить insights (если не нужна статистика)

```bash
ssh root@31.128.36.81

# Отредактировать docker-compose.yml
nano /root/docker-compose.yml

# Добавить в environment секцию n8n:
# - N8N_DIAGNOSTICS_ENABLED=false
# - N8N_METRICS=false

# Перезапустить
cd /root
docker compose restart n8n
```

### Вариант 4: Проверить и исправить workflow

1. Откройте n8n: https://n8n4.daniillepekhin.ru
2. Найдите workflow "Рассылка в клубе"
3. Проверьте:
   - Есть ли бесконечные циклы?
   - Правильно ли настроены триггеры?
   - Не запускается ли workflow слишком часто?
4. Отключите или исправьте проблемный workflow

## Рекомендация

**Выполните Вариант 1 + Вариант 2:**

```bash
ssh root@31.128.36.81

# 1. Очистить проблемную статистику
docker exec postgres psql -U postgres -d n8n -c "
DELETE FROM n8n_insights_by_period
WHERE value > 10000000 OR \"periodStart\" < '2025-09-01';
"

# 2. Изменить тип на bigint
docker exec postgres psql -U postgres -d n8n -c "
ALTER TABLE n8n_insights_by_period
ALTER COLUMN value TYPE bigint;
"

# 3. Перезапустить n8n
docker restart root-n8n-1

# 4. Проверить логи
docker logs --tail 50 root-n8n-1
```

## Проверка после исправления

```bash
# Проверить что ошибок нет
docker logs --tail 100 root-n8n-1 | grep -i error

# Проверить что n8n работает
curl -I https://n8n4.daniillepekhin.ru

# Проверить максимальное значение
docker exec postgres psql -U postgres -d n8n -c "
SELECT MAX(value) as max_value, COUNT(*) as total_rows
FROM n8n_insights_by_period;
"
```
