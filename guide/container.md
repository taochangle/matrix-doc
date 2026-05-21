# 依赖注入

Matrix 使用 [PHP-DI](https://php-di.org/) 作为依赖注入容器，支持自动装配。

## 自动装配

无需配置，PHP-DI 通过反射自动解析构造函数和方法参数：

```php
class UserController
{
    public function __construct(
        protected UserService $service,   // ← 自动 new UserService()
        protected Logger $logger           // ← 自动 new Logger()
    ) {}
}

// 无需手动组装
$controller = $app->getContainer()->get(UserController::class);
```

## 手动绑定

如果需要接口到实现的绑定：

```php
$container = $app->getContainer();

// 接口 → 实现
$container->set(UserRepositoryInterface::class, new MySQLUserRepository());

// 工厂闭包
$container->set(Logger::class, function () {
    return new Logger('/var/log/app.log');
});
```

## 获取容器

```php
$container = $app->getContainer();

// 获取实例
$service = $container->get(UserService::class);

// 调用方法（自动注入参数）
$result = $container->call([$controller, 'method']);
```

## 更多用法

参考 [PHP-DI 官方文档](https://php-di.org/doc/)。
