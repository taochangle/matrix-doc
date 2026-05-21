# 请求

使用 Symfony `HttpFoundation\Request`。

## 常用方法

```php
$method  = $request->getMethod();              // GET / POST
$path    = $request->getPathInfo();            // /api/user
$query   = $request->query->get('page');       // ?page=1
$post    = $request->request->get('name');     // POST body
$body    = $request->getContent();             // raw body
$id      = $request->attributes->get('id');    // 路由参数
$token   = $request->headers->get('Authorization'); // 请求头
$auth    = $request->attributes->get('auth_user');  // JWT 中间件注入
```

## 创建

在 `index.php` 中：

```php
$request = Request::createFromGlobals();
```

参考 [Symfony HttpFoundation 文档](https://symfony.com/doc/current/components/http_foundation.html)。
