# Container

`Matrix\Container` 是 IoC 容器的核心实现。

## bind()

```php
public function bind(string $abstract, string|Closure $concrete, bool $shared = false): void
```

注册普通绑定，每次 `make()` 创建新实例。

```php
$container->bind(UserRepositoryInterface::class, MySQLUserRepository::class);
$container->bind('config', fn(Container $c) => parse_ini_file('config.ini'));
```

## singleton()

```php
public function singleton(string $abstract, string|Closure|null $concrete = null): void
```

注册单例绑定，每次 `make()` 返回同一实例。`$concrete` 为 null 时默认用 `$abstract` 自身。

```php
$container->singleton(Database::class);
$container->singleton(LoggerInterface::class, FileLogger::class);
```

## make()

```php
public function make(string $abstract): object
```

从容器解析依赖：

1. 已在 `$instances` 中的单例 → 直接返回
2. 有绑定 → 按绑定规则构建（Closure 执行 / 类递归解析）
3. 无绑定 → 反射递归解析构造函数

```php
$controller = $container->make(UserController::class);
```

## 内部方法

### resolveClass()

```php
protected function resolveClass(string $class): object
```

利用 `ReflectionClass` 自动解析构造函数参数。内部缓存了反射实例。

未实例化（接口/抽象类）时会抛出 `\RuntimeException`。

### resolveParameter()

```php
protected function resolveParameter(\ReflectionParameter $param): mixed
```

解析单个构造函数参数：
- 有类型提示 → 递归 `make()`
- 内置类型 → 尝试默认值
- 无默认值 → 抛出异常
