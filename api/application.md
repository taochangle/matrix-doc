# Application

`Matrix\Application` 是框架内核。

## 常量

```php
Application::NAME;    // "Matrix Framework"
Application::VERSION; // "1.0.0"
```

## 构造选项

```php
$app = new Application([
    'base_path'  => '/path/to/app',      // 应用根路径
    'database'   => [                     // 数据库配置
        'driver'   => 'mysql',
        'host'     => '127.0.0.1',
        'database' => 'matrix',
        'username' => 'root',
        'password' => '',
    ],
    'debug'      => true,                 // 调试面板 + 异常页面
    'log_path'   => 'storage/logs/matrix.log',
    'views_path' => 'views/',             // Twig 模板目录
]);
```

## handle()

处理 HTTP 请求，自动注册调试面板资源路由，包裹全局中间件洋葱。

```php
$response = $app->handle($request);
```

## loadRoutes()

```php
$app->loadRoutes(__DIR__ . '/../routes/web.php');
```

## getContainer()

返回注入容器实例。

## getDebugBar() / getLogger()

获取调试面板 / 日志实例（debug 关闭时返回 null）。
