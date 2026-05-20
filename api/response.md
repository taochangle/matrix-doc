# Response

`Matrix\Http\Response` 封装 HTTP 响应。

## setStatusCode() / getStatusCode()

```php
public function setStatusCode(int $code): self
public function getStatusCode(): int
```

设置/获取 HTTP 状态码，默认 `200`。

## setHeader() / getHeaders()

```php
public function setHeader(string $key, string $value): self
public function getHeaders(): array
```

设置/获取响应头。

## setContent() / getContent()

```php
public function setContent(string $content): self
public function getContent(): string
```

设置/获取响应体。

## json() 静态工厂

```php
public static function json(mixed $data, int $statusCode = 200, int $flags = JSON_UNESCAPED_UNICODE): self
```

创建 JSON 响应的快捷方法，自动设置 `Content-Type: application/json; charset=utf-8`。

```php
return Response::json(['status' => 'ok']);
return Response::json(['error' => 'Not found'], 404);
return Response::json($data, 200, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
```

## send()

```php
public function send(): void
```

发送响应到浏览器。执行顺序：

1. `http_response_code($statusCode)` 设置状态码
2. 遍历 headers → `header()` 输出
3. `echo $content` 输出响应体
