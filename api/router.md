# RouteCollector

`Matrix\Routing\RouteCollector` 路由注册器。

## get() / post() / put() / delete()

```php
$router->get('/', [IndexController::class, 'index']);
$router->post('/login', [AuthController::class, 'login']);
```

## middleware()

```php
$router->middleware($jwt)->get('/api/users', [UserController::class, 'index']);
```

## 路由语法

```
/static
/api/user/{id:\d+}         # 必选参数
/blog[/{page:\d+}]          # 可选参数
```
