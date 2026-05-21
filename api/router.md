# RouteCollector

`Matrix\Routing\RouteCollector` 对 FastRoute 的封装，提供路由注册 API。

## get() / post() / put() / delete()

```php
public function get(string $uri, string|array|Closure $handler): void
public function post(string $uri, string|array|Closure $handler): void
public function put(string $uri, string|array|Closure $handler): void
public function delete(string $uri, string|array|Closure $handler): void
```

## middleware()

```php
public function middleware(callable $mw): self
```

为下一条路由注册中间件：

```php
$router->middleware($jwt)->get('/api/users', [UserController::class, 'index']);
```

## 路由语法

底层为 FastRoute：

```
/static/path                          # 静态
/api/user/{id:\d+}                    # 参数 + 正则
/blog[/{page:\d+}]                    # 可选段
```

## 处理器格式

| 格式 | 示例 |
|------|------|
| 闭包 | `fn() => new Response('ok')` |
| 数组 | `[UserController::class, 'index']` |
