# 响应

## JsonResponse

```php
return Response::json(['status' => 'ok']);
return Response::json(['error' => 'Not found'], 404);
```

## HTML 响应

```php
return new Response('<h1>Hello</h1>');
```

## 设置响应头

```php
$response->headers->set('X-Powered-By', 'Matrix');
$response->headers->set('Cache-Control', 'no-cache');
```

## 调试面板

- **HTML 响应**：自动注入调试工具栏到 `</body>` 前
- **JSON 响应**：通过 `X-DebugBar-Id` Header 传递
