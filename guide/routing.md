# 路由

## 注册路由

路由定义在 `routes/web.php` 中，变量 `$router` 为 `Matrix\Router` 实例。

```php
// GET 请求
$router->get('/api/user', [UserController::class, 'index']);

// POST 请求
$router->post('/api/user', [UserController::class, 'store']);

// 闭包处理器
$router->get('/', function (Request $request): Response {
    return Response::json(['status' => 'ok']);
});
```

## 动态路由

使用 `{param}` 语法捕获 URL 段：

```php
$router->get('/api/user/{id}', [UserController::class, 'show']);
$router->get('/api/post/{postId}/comment/{commentId}', [CommentController::class, 'show']);
```

在控制器中通过 `$request->route()` 获取参数：

```php
public function show(Request $request): Response
{
    $id = (int) $request->route('id');
    $user = $this->userService->findById($id);
    // ...
}
```

## 路由匹配规则

- `/api/user/{id}` 匹配 `/api/user/1`、`/api/user/abc` 等，不匹配 `/api/user/1/posts`
- 静态路由精确匹配优先于动态路由
- 不匹配时返回 404
