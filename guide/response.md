# 响应

使用 Symfony `HttpFoundation\Response`。

## JsonResponse

```php
use Symfony\Component\HttpFoundation\JsonResponse;

return new JsonResponse(['status' => 'ok']);
return new JsonResponse(['error' => 'Not found'], 404);
```

## HTML 响应

```php
use Symfony\Component\HttpFoundation\Response;

return new Response('<h1>Hello</h1>');
```

HTML 页面会自动获得 DebugBar 调试工具栏（debug 模式下）。

## 设置响应头

```php
$response->headers->set('X-Powered-By', 'Matrix');
$response->headers->set('Cache-Control', 'no-cache');
```

## DebugBar 响应

- **HTML 响应**：DebugBar 自动注入 JavaScript/CSS 到 `</body>` 前
- **JSON 响应**：DebugBar 通过 `X-DebugBar-Id` Header 传递

参考 [Symfony Response 文档](https://symfony.com/doc/current/components/http_foundation.html#response)。
