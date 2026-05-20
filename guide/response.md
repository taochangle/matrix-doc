# 响应

## 构建响应

```php
use Matrix\Http\Response;

// 基础响应
$response = new Response();
$response->setStatusCode(200);
$response->setHeader('Content-Type', 'text/html; charset=utf-8');
$response->setContent('<h1>Hello</h1>');
$response->send();  // 发送到浏览器
```

## JSON 快捷方法

```php
// 200 OK
return Response::json(['code' => 0, 'data' => $users]);

// 自定义状态码
return Response::json(['code' => 1, 'message' => 'Not found'], 404);

// 自定义 JSON flags
return Response::json($data, 200, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
```

## HTML 响应

```php
$response = new Response();
$response->setHeader('Content-Type', 'text/html; charset=utf-8');
$response->setContent('<h1>Welcome to Matrix!</h1>');
return $response;
```

## 链式调用

所有 setter 都返回 `$this`，支持链式：

```php
return (new Response())
    ->setStatusCode(201)
    ->setHeader('Content-Type', 'application/json; charset=utf-8')
    ->setContent(json_encode(['id' => 1]));
```

## 响应头

```php
$response->setHeader('X-Powered-By', 'Matrix Framework');

// 获取所有响应头
$headers = $response->getHeaders();  // ['Content-Type' => '...', 'X-Powered-By' => '...']
```
