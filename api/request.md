# Request

Matrix 使用 Symfony `Request` 类。参考 [Symfony HttpFoundation 文档](https://symfony.com/doc/current/components/http_foundation.html)。

## 创建

在 `index.php` 中：

```php
$request = Request::createFromGlobals();
```

## 常用方法

```php
$method   = $request->getMethod();           // GET / POST
$path     = $request->getPathInfo();         // /api/user
$query    = $request->query->get('page');    // ?page=1
$post     = $request->request->get('name');  // POST body
$body     = $request->getContent();          // raw body
$id       = $request->attributes->get('id'); // 路由参数
$header   = $request->headers->get('X-Key'); // 请求头
$ip       = $request->getClientIp();         // 客户端 IP
$isJson   = $request->isJson();              // 是否 JSON 请求
```
