# Application

`Matrix\Application` 是框架内核。

## 构造函数

```php
public function __construct(array $options = [])
```

**选项：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `database` | array | Eloquent 数据库配置 |
| `debug` | bool | 启用 Ignition + DebugBar，默认 `APP_DEBUG` 环境变量 |

```php
$app = new Application([
    'database' => require 'config/database.php',
    'debug'    => true,
]);
```

当 `debug=true` 时自动启用：
- **Ignition** 异常错误页
- **DebugBar** 调试工具栏（HTML 注入 + PDO SQL 追踪）
- **DebugBarMiddleware** 全局中间件

当 `debug=false` 时全部关闭，零额外开销。

## getContainer()

```php
public function getContainer(): DI\Container
```

获取 PHP-DI 容器实例。

## getDebugBar()

```php
public function getDebugBar(): ?StandardDebugBar
```

获取 DebugBar 实例（debug 关闭时返回 null）。手动添加消息：

```php
$app->getDebugBar()?->getCollector('messages')?->info('hello');
// 或简写
$app->getDebugBar()?->offsetSet('messages', ...);
```

## loadRoutes()

```php
public function loadRoutes(string $file): self
```

加载路由文件，文件中 `$router` 和 `$app` 可用。

## handle()

```php
public function handle(Request $request): Response
```

处理请求：路由匹配 → 中间件 → 控制器 → Response。
