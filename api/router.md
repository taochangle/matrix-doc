# Router

`Matrix\Router` 负责路由注册与请求分发。

## get()

```php
public function get(string $uri, string|array|Closure $handler): void
```

注册 GET 路由。

```php
$router->get('/', fn($req) => Response::json(['ok']));
$router->get('/api/user', [UserController::class, 'index']);
$router->get('/api/user/{id}', [UserController::class, 'show']);
```

## post()

```php
public function post(string $uri, string|array|Closure $handler): void
```

注册 POST 路由。

```php
$router->post('/api/user', [UserController::class, 'store']);
```

## dispatch()

```php
public function dispatch(Request $request, Container $container): Response
```

分发请求到匹配的路由处理器。无匹配时返回 404 Response。

## 路由匹配规则

- `{param}` 匹配除 `/` 外的任意字符，参数名需为 `\w+`
- URI 中的正则特殊字符（`.` `+` 等）会被转义，不会误匹配
- 匹配成功 → 参数写入 `$request->routeParams`
- 匹配失败 → 返回 `404 Not Found`

## 处理器格式

| 格式 | 示例 |
|------|------|
| 闭包 | `fn(Request $r): Response => ...` |
| 数组（类名+方法） | `[UserController::class, 'index']` |

数组格式时，控制器通过 `Container::make()` 实例化，支持构造注入。
