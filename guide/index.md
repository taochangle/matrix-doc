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

访问 `http://localhost:8000/`。

## CLI 命令

```bash
./matrix serve                    # 启动开发服务器
./matrix migrate                  # 运行数据库迁移
./matrix make:controller Hello    # 生成控制器
./matrix make:middleware Auth     # 生成中间件
./matrix help                     # 列出所有命令
```

## 调试工具

**DebugBar** — 访问任意 HTML 页面，底部直接出现调试工具条：
- 消息日志、请求时间线、SQL 查询、内存占用
- 无需安装任何浏览器插件

**Ignition** — 异常自动呈现调用栈 + 代码片段

**dd() / dump()** — Symfony VarDumper 全项目可用

## 第一个控制器

```php
// app/Controllers/HelloController.php
namespace App\Controllers;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class HelloController
{
    public function greet(): Response
    {
        return new JsonResponse(['hello' => 'world']);
    }
}
```

```php
// routes/web.php
$router->get('/hello', [App\Controllers\HelloController::class, 'greet']);
```
