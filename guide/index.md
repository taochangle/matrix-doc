# 快速开始

## 环境要求

- PHP >= 8.1
- Composer >= 2.0

## 创建项目

Matrix 采用核心框架与应用脚手架分离的架构。

```
matrix-framework/     # 核心框架库
matrix-app/           # 应用脚手架
  ├── app/
  │   ├── Controllers/
  │   ├── Middlewares/
  │   └── Services/
  ├── public/
  │   └── index.php   # 单一入口
  ├── routes/
  │   └── web.php     # 路由定义
  └── vendor/         # 依赖（含 framework 软链接）
```

## 启动

```bash
# 安装依赖
composer update -d matrix-app

# 启动开发服务器
php -S 0.0.0.0:8000 -t matrix-app/public
```

## 你的第一个路由

在 `routes/web.php` 中：

```php
$router->get('/', function (Matrix\Http\Request $request): Matrix\Http\Response {
    return Matrix\Http\Response::json([
        'message' => 'Hello Matrix!',
    ]);
});
```

访问 `http://localhost:8000/` 即可看到 JSON 响应。

## 第一个控制器

```php
// app/Controllers/HelloController.php
namespace App\Controllers;

use Matrix\Http\Request;
use Matrix\Http\Response;

class HelloController
{
    public function greet(Request $request): Response
    {
        return Response::json(['hello' => 'world']);
    }
}
```

```php
// routes/web.php
$router->get('/hello', [App\Controllers\HelloController::class, 'greet']);
```
