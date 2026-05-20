# Pipeline

`Matrix\Pipeline` 实现洋葱模型中间件栈。

## send()

```php
public function send(Request $request): self
```

设置要通过管道传递的请求。

## through()

```php
public function through(array $middleware): self
```

设置中间件栈，按数组顺序从外到内执行。

## then()

```php
public function then(Closure $destination): Response
```

设置核心处理逻辑并执行管道。使用 `array_reduce` + `array_reverse` 构建洋葱模型：

```
Middleware[0]  ────┐
                    │ before
                    ↓
Middleware[1]  ────┐
                    │ before
                    ↓
Core Handler   ────┐
                    │ execute
                    ↓
Middleware[1]   ───┘ after

Middleware[0]   ───┘ after
```

## 典型用法

在 `Application::handle()` 中：

```php
$pipeline = new Pipeline();

$response = $pipeline
    ->send($request)
    ->through($this->globalMiddleware)
    ->then(function (Request $request): Response {
        return $this->router->dispatch($request, $this);
    });
```
