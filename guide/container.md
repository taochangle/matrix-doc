# IoC 容器

Matrix 内置一个轻量级的 IoC 容器，支持自动依赖解析。

## 绑定

```php
$app = new Matrix\Application();

// 普通绑定：每次 make 创建新实例
$app->bind(UserRepositoryInterface::class, MySQLUserRepository::class);

// 单例绑定：每次 make 返回同一实例
$app->singleton(Database::class);
```

## 自动解析

容器利用 PHP Reflection API 自动递归解析构造函数依赖：

```php
class UserController
{
    public function __construct(
        protected UserService $service,   // ← 自动 new UserService()
        protected Logger $logger           // ← 自动 new Logger()
    ) {}
}

// 无需手动组装
$controller = $app->make(UserController::class);
```

解析顺序：检查 `$instances`（已解析单例） → 检查 `$bindings`（绑定表） → `ReflectionClass` 递归解析。

## 接口绑定

```php
$app->bind(
    UserRepositoryInterface::class,
    MySQLUserRepository::class
);

// make(Interface::class) 会实例化 MySQLUserRepository
$repo = $app->make(UserRepositoryInterface::class);
```

未绑定的接口会抛出友好异常：

> 无法实例化 XxxInterface，请先通过 bind() 或 singleton() 绑定到具体实现

## 反射缓存

容器内部缓存了 `ReflectionClass` 实例，重复解析同一类时无额外反射开销。
