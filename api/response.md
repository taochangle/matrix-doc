# Response

Matrix 使用 Symfony `Response` 系列。

## 常用响应类

| 类 | 用途 |
|---|------|
| `Response` | 基础响应 |
| `JsonResponse` | JSON 响应 |
| `RedirectResponse` | 重定向 |
| `StreamedResponse` | 流式输出 |
| `BinaryFileResponse` | 文件下载 |

## JsonResponse

```php
// 200
return new JsonResponse(['status' => 'ok']);

// 自定义状态码
return new JsonResponse(['error' => 'Not found'], 404);
```

## 基础响应

```php
$response = new Response('<h1>Hello</h1>');
$response->headers->set('X-Powered-By', 'Matrix');
return $response;
```

## 参考

[Symfony Response 文档](https://symfony.com/doc/current/components/http_foundation.html#response)
