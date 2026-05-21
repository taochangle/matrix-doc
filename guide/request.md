# 请求

Matrix 使用 Symfony `HttpFoundation\Request` 封装 HTTP 请求。

## 获取请求信息

```php
use Symfony\Component\HttpFoundation\Request;

public function index(Request $request): Response
{
    // 方法和路径
    $method = $request->getMethod();        // 'GET' / 'POST'
    $path   = $request->getPathInfo();      // '/api/user'

    // Query 参数 (?page=1)
    $page = $request->query->get('page', 1);

    // POST 参数
    $name = $request->request->get('name');

    // JSON Body
    $data = json_decode($request->getContent(), true);

    // 路由参数
    $id = $request->attributes->get('id');

    // 所有 Query 参数
    $all = $request->query->all();
}
```

## JSON 请求体

```php
// Content-Type: application/json
$body = json_decode($request->getContent(), true);
$name = $body['name'] ?? null;
```

## 请求头

```php
$token = $request->headers->get('Authorization');
$type  = $request->headers->get('Content-Type');
```

## 更多用法

参考 [Symfony HttpFoundation 文档](https://symfony.com/doc/current/components/http_foundation.html)。
