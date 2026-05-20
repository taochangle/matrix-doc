# Application

`Matrix\Application` 继承 `Container`，作为框架的入口应用类。

## 构造函数

```php
public function __construct()
```

初始化时自动注册 `Router::class` 单例。

## 静态方法

### getInstance()

```php
public static function getInstance(): self
```

获取 Application 单例。首次调用时创建实例。

## 实例方法

### getRouter()

```php
public function getRouter(): Router
```

获取路由收集器。

### addGlobalMiddleware()

```php
public function addGlobalMiddleware(array $middleware): void
```

注册全局中间件，按数组顺序执行。

```php
$app->addGlobalMiddleware([
    new App\Middlewares\GlobalLogger(),
]);
```

### loadRoutes()

```php
public function loadRoutes(string $file): void
```

加载路由文件，文件中 `$router` 变量为 Router 实例。

```php
$app->loadRoutes(__DIR__ . '/../routes/web.php');
```

### handle()

```php
public function handle(Request $request): void
```

处理 HTTP 请求的入口方法。流程：

1. 创建 Pipeline，发送 Request
2. 依次通过全局中间件
3. 进入 Router 分发闭包
4. 调用 `$response->send()` 输出

所有未捕获异常会被转为 500 JSON 响应：`{"code":-1,"message":"..."}`。

### callClosure()

```php
public function callClosure(Closure $closure, Request $request): Response
```

调用闭包，自动解析闭包参数（Request 注入 + 容器解析）。

### callMethod()

```php
public function callMethod(object $instance, string $method, Request $request): Response
```

调用对象方法，自动解析方法参数。
