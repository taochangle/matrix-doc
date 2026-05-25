# 路由

在 `routes/web.php` 中定义，`$router` 为 `Matrix\Routing\RouteCollector`。

## 注册

```php
$router->get('/', [IndexController::class, 'index']);
$router->post('/login', [AuthController::class, 'login']);
$router->get('/api/user/{id:\d+}', [UserController::class, 'show']);
```

## 中间件

```php
$router->middleware($jwt)
       ->get('/api/users', [UserController::class, 'index']);
```

## 路由语法

```
/static
/api/user/{id:\d+}         # 必选参数
/blog[/{page:\d+}]          # 可选参数
```
