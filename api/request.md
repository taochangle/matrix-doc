# Request

`Matrix\Http\Request` 封装当前 HTTP 请求。

## getMethod()

```php
public function getMethod(): string
```

返回请求方法（`GET` / `POST` / `PUT` / `DELETE` 等），取自 `$_SERVER['REQUEST_METHOD']`。

## getPath()

```php
public function getPath(): string
```

返回请求路径（不含 query string），如 `/api/user`。

## get()

```php
public function get(string $key, mixed $default = null): mixed
```

获取 Query 参数 `$_GET` 中的值。

```php
$page = $request->get('page', 1);
```

## post()

```php
public function post(string $key, mixed $default = null): mixed
```

获取 POST 参数 `$_POST` 中的值。

## all()

```php
public function all(): array
```

返回所有 `$_GET` 参数。

## getBody()

```php
public function getBody(): string
```

返回原始请求体（`php://input`）。

## json()

```php
public function json(string $key = null, mixed $default = null): mixed
```

解析 JSON 请求体（当 `Content-Type: application/json` 时）。只解析一次，结果缓存。

```php
$data = $request->json();           // 整个数组
$name = $request->json('name');     // 指定 key
$age  = $request->json('age', 18);  // 带默认值
```

## route()

```php
public function route(string $key, mixed $default = null): mixed
```

获取单个路由参数。

```php
// 路由: /api/user/{id}
$id = $request->route('id');  // '42'
```

## routeParams()

```php
public function routeParams(): array
```

返回所有路由参数。

## setRouteParams()

```php
public function setRouteParams(array $params): void
```

设置路由参数（由 Router 内部调用）。
