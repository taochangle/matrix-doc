# RouteCollector

`Matrix\Routing\RouteCollector` 是对 FastRoute 的薄封装，提供简洁的路由注册 API。

## get() / post() / put() / delete()

```php
public function get(string $uri, string|array|Closure $handler): void
public function post(string $uri, string|array|Closure $handler): void
public function put(string $uri, string|array|Closure $handler): void
public function delete(string $uri, string|array|Closure $handler): void
```

## 路由语法

底层为 FastRoute，支持：

```
/static/path                          # 静态路由
/api/user/{id:\d+}                    # 动态参数 + 正则约束
/api/post/{postId:\d+}/comment/{cId}  # 多段参数
/blog[/{page:\d+}]                    # 可选段
```

## 处理器格式

| 格式 | 示例 |
|------|------|
| 闭包 | `fn() => new Response('ok')` |
| 数组 | `[UserController::class, 'index']` |

## getRoutes()

```php
public function getRoutes(): array
```

返回已注册的路由数组，供 Application 内部使用。
