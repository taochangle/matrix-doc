# 快速开始

## 环境要求

- [Docker](https://www.docker.com/)（推荐）
- 或 PHP >= 8.1 + Composer >= 2.0

## 创建项目

```bash
git clone https://github.com/taochangle/matrix-app.git my-project
cd my-project
docker compose up -d
```

没有 Docker？手动启动：

```bash
composer install
./matrix serve
```

访问 `http://localhost:8000/` 看到欢迎页。

## CLI 命令

```bash
./matrix serve                    # 启动开发服务器
./matrix make:controller Hello    # 生成控制器
./matrix make:middleware Auth     # 生成中间件
./matrix help                     # 列出所有命令
```

## 项目目录

```
my-project/
├── app/
│   ├── Controllers/
│   ├── Middlewares/
│   └── Services/
├── public/
│   └── index.php         # 单一入口
├── routes/
│   └── web.php           # 路由定义
├── vendor/               # 依赖（自动安装）
├── matrix                # CLI 工具
├── Dockerfile
└── docker-compose.yml
```

## 你的第一个路由

在 `routes/web.php` 中添加：

```php
$router->get('/hello', function (): Symfony\Component\HttpFoundation\Response {
    return new Symfony\Component\HttpFoundation\JsonResponse(['message' => 'Hello Matrix!']);
});
```

访问 `http://localhost:8000/hello` 即可看到 JSON 响应。

## 第一个控制器

```php
// app/Controllers/HelloController.php
namespace App\Controllers;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class HelloController
{
    public function greet(Request $request): Response
    {
        return new JsonResponse(['hello' => 'world']);
    }
}
```

```php
// routes/web.php
$router->get('/hello', [App\Controllers\HelloController::class, 'greet']);
```
