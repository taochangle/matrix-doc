# 依赖注入

Matrix 使用 [PHP-DI](https://php-di.org/) 作为依赖注入容器。

## 自动装配

无需配置，PHP-DI 通过反射自动解析构造函数和方法参数：

```php
class UserController
{
    public function __construct(
        protected UserService $service,   // 自动 new UserService()
    ) {}

    public function index(Request $request, StandardDebugBar $debugBar): Response
    {
        // $request   → Symfony Request（从容器获取）
        // $debugBar  → StandardDebugBar（从容器获取）
    }
}
```

## 获取容器

```php
$container = $app->getContainer();

// 获取实例
$service = $container->get(UserService::class);

// 接口绑定
$container->set(LoggerInterface::class, new FileLogger());
```

## DebugBar 访问

```php
$app->getDebugBar()?->getCollector('messages')?->info('手动消息');
```

PHP-DI 中已自动绑定 `StandardDebugBar::class`。
