# 路由

路由定义在 `routes/web.php` 中，变量 `$router` 为 `Matrix\Routing\RouteCollector` 实例，底层基于 FastRoute。

## 注册路由

```php
use App\Controllers\UserController;
use Symfony\Component\HttpFoundation\JsonResponse;

// 闭包处理器
$router->get('/', function (): Response {
    return new Response('<h1>Hello</h1>');
});

// 控制器处理器
$router->get('/api/user', [UserController::class, 'index']);
$router->post('/api/user', [UserController::class, 'store']);
$router->put('/api/user/{id:\d+}', [UserController::class, 'update']);
$router->delete('/api/user/{id:\d+}', [UserController::class, 'destroy']);
```

## 动态路由

使用 FastRoute 语法 `{param:pattern}` 捕获 URL 段：

```php
// 简单占位
$router->get('/api/user/{id:\d+}', [UserController::class, 'show']);

// 多段参数
$router->get('/api/post/{postId:\d+}/comment/{commentId:\d+}', [CommentController::class, 'show']);

// 可选参数
$router->get('/blog[/{page:\d+}]', [BlogController::class, 'list']);
```

在控制器中通过 `$request->attributes->get()` 获取：

```php
public function show(Request $request): Response
{
    $id = (int) $request->attributes->get('id');
    // ...
}
```

## 匹配规则

- 不匹配时 → 404
- 方法不匹配时 → 405
- FastRoute 按注册顺序匹配，先注册的优先
