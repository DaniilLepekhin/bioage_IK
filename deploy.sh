#!/bin/bash

# Цвета для вывода
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

SERVER="31.128.36.81"
USER="root"
PASSWORD="SV%4Kul%tn"
REMOTE_DIR="/root/bioage-webapp"
LOCAL_DIR="/Users/daniillepekhin/My Python/egiazarova/bioage_webapp"

echo -e "${YELLOW}=== Deployment script для BioAge WebApp ===${NC}\n"

# Проверка доступности сервера
echo -e "${YELLOW}Проверка доступности сервера...${NC}"
if nc -zv -w 5 $SERVER 22 2>&1 | grep -q succeeded; then
    echo -e "${GREEN}✓ Сервер доступен${NC}\n"
else
    echo -e "${RED}✗ Сервер недоступен${NC}"
    exit 1
fi

# Ожидание 2 минуты перед подключением (для fail2ban)
echo -e "${YELLOW}Ожидание 120 секунд перед подключением...${NC}"
sleep 120

# Загрузка файлов
echo -e "${YELLOW}Загрузка index.html...${NC}"
sshpass -p "$PASSWORD" scp -o ConnectTimeout=30 "$LOCAL_DIR/index.html" $USER@$SERVER:$REMOTE_DIR/
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ index.html загружен${NC}"
else
    echo -e "${RED}✗ Ошибка загрузки index.html${NC}"
    exit 1
fi

sleep 5

echo -e "${YELLOW}Загрузка styles-adaptive.css...${NC}"
sshpass -p "$PASSWORD" scp -o ConnectTimeout=30 "$LOCAL_DIR/styles-adaptive.css" $USER@$SERVER:$REMOTE_DIR/
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ styles-adaptive.css загружен${NC}"
else
    echo -e "${RED}✗ Ошибка загрузки styles-adaptive.css${NC}"
    exit 1
fi

sleep 5

# Перезапуск Docker
echo -e "\n${YELLOW}Перезапуск Docker контейнера...${NC}"
sshpass -p "$PASSWORD" ssh -o ConnectTimeout=30 $USER@$SERVER << 'ENDSSH'
cd /root/bioage-webapp
docker-compose down
docker-compose up -d --build
docker ps | grep bioage
ENDSSH

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Docker контейнер перезапущен${NC}"
else
    echo -e "${RED}✗ Ошибка перезапуска Docker${NC}"
    exit 1
fi

echo -e "\n${GREEN}=== Деплой завершен успешно ===${NC}"
echo -e "Проверьте сайт: ${YELLOW}https://bioageik.daniillepekhin.com${NC}"
