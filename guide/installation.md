# 安装

## 创建项目

```bash
git clone https://github.com/taochangle/matrix-app.git my-project
cd my-project
composer install
```

## 启动

```bash
php -S 0.0.0.0:8000 -t public
```

访问 `http://localhost:8000/` 看到欢迎页。

## 验证

```bash
curl http://localhost:8000/
curl http://localhost:8000/api/user
curl http://localhost:8000/api/user/2
```

## 环境要求

- PHP >= 8.1
- Composer >= 2.0
