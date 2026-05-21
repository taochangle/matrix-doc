# 响应

Matrix 使用 Symfony `HttpFoundation\Response` 系列。

## JsonResponse

```php
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

// 200
return new JsonResponse(['code' => 0, 'data' => $users]);

// 带状态码
return new JsonResponse(['error' => 'Not found'], Response::HTTP_NOT_FOUND);
```

## HTML 响应

```php
use Symfony\Component\HttpFoundation\Response;

return new Response('<h1>Welcome to Matrix!</h1>');
```

## 设置响应头

```php
$response = new JsonResponse($data);
$response->headers->set('X-Powered-By', 'Matrix');
$response->headers->set('Cache-Control', 'no-cache');

return $response;
```

## 状态码常量

```php
Response::HTTP_OK              // 200
Response::HTTP_CREATED         // 201
Response::HTTP_BAD_REQUEST     // 400
Response::HTTP_NOT_FOUND       // 404
Response::HTTP_INTERNAL_SERVER_ERROR  // 500
```

## 其他响应类型

```php
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
```

参考 [Symfony Response 文档](https://symfony.com/doc/current/components/http_foundation.html#response)。
