# 安装

## 环境要求

- [Docker](https://www.docker.com/)（推荐）
- 或 PHP >= 8.1 + Composer >= 2.0

## 创建项目

### Docker（推荐）

```bash
git clone https://github.com/taochangle/matrix-app.git my-project
cd my-project
docker compose up -d
```

含 MySQL 8.0，自动启动。

### 手动

```bash
git clone https://github.com/taochangle/matrix-app.git my-project
cd my-project
composer install
./matrix serve
```

访问 `http://localhost:8000/`。

## 数据库迁移

```bash
# 创建迁移文件
vendor/bin/phinx create CreateUsersTable -c config/phinx.php

# 执行迁移
./matrix migrate
```

## 验证

```bash
curl http://localhost:8000/
curl http://localhost:8000/api/user
```
