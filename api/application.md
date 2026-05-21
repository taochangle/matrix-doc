# Application

`Matrix\Application` 是框架的核心粘合类。

## 构造函数

```php
public function __construct()
```

初始化 PHP-DI Container（自动装配模式开启）。

## getContainer()

```php
public function getContainer(): DI\Container
```

获取 PHP-DI 容器实例，用于手动绑定或解析。

```php
$container = $app->getContainer();
$container->set(Logger::class, new FileLogger());
```

## loadRoutes()

```php
public function loadRoutes(string $file): self
```

加载路由文件。文件中 `$router` 为 `RouteCollector` 实例。

```php
$app->loadRoutes(__DIR__ . '/../routes/web.php');
```

## handle()

```php
public function handle(Request $request): Response
```

处理请求的核心方法。

1. 用 FastRoute `simpleDispatcher` 构建分发器
2. 匹配路由，提取参数写入 `$request->attributes`
3. 将 Request 注入 PHP-DI 容器
4. 对闭包：`$container->call($handler)`
5. 对控制器：`$container->get($class)` + `$container->call([$controller, $method])`
6. 返回值自动包装为 Response

返回值：
- `Dispatcher::FOUND` → 控制器/闭包返回的 Response
- `Dispatcher::NOT_FOUND` → 404
- `Dispatcher::METHOD_NOT_ALLOWED` → 405
