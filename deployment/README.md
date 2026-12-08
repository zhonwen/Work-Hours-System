# GSMS 部署

腾讯云轻量（Ubuntu），目录 `/home/ubuntu/Work-Hours-System`。使用 `docker-compose.prod.yml`。命令都在该目录执行。

- Docker 20.10+，Docker Compose 2.0+
- 云主机 2 核 2G+（1G 内存构建易 OOM）
- 安全组放行 22、80，不要对公网放行 3306

## 首次部署

```bash
sudo apt update
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker ubuntu
newgrp docker

cd ~
git clone <仓库地址> Work-Hours-System
cd Work-Hours-System

cp .env.prod.example .env.prod
```

`.env.prod` 必改：`MYSQL_ROOT_PASSWORD`、`MYSQL_PASSWORD`、`JWT_SECRET`（≥32 位）、`CORS_ALLOWED_ORIGINS`（`http://公网IP` 或域名）。

```bash
docker compose -f docker-compose.prod.yml --env-file .env.prod up -d --build
docker compose -f docker-compose.prod.yml --env-file .env.prod ps
```

- 前端：`http://<公网IP>`
- 健康检查：`http://<公网IP>/actuator/health`

## 更新

```bash
cd /home/ubuntu/Work-Hours-System
git pull
docker compose -f docker-compose.prod.yml --env-file .env.prod up -d --build
docker compose -f docker-compose.prod.yml --env-file .env.prod ps
```

SSH 断开后，重新进入该目录再执行同一条 `up -d --build`。

```bash
docker compose -f docker-compose.prod.yml --env-file .env.prod logs -f backend
curl -fsS http://127.0.0.1/actuator/health
```

## 备份与停止

```bash
cd /home/ubuntu/Work-Hours-System
set -a && source .env.prod && set +a
docker exec gsms-mysql mysqldump -ugsms -p"$MYSQL_PASSWORD" gsms > backup-$(date +%F).sql

docker compose -f docker-compose.prod.yml --env-file .env.prod down
```
