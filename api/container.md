# 依赖注入

Matrix 使用 PHP-DI 作为 IoC 容器。详见 [PHP-DI 官方文档](https://php-di.org/doc/)。

## 获取容器

```php
$container = $app->getContainer();
```

## 获取实例

```php
$service = $container->get(App\Services\UserService::class);
```

## 接口绑定

```php
$container->set(LoggerInterface::class, new FileLogger());
$container->set(LoggerInterface::class, fn() => new FileLogger('/var/log/app.log'));
```

## 调用方法

```php
// 自动注入方法参数
$result = $container->call([$controller, 'method']);
$result = $container->call($closure);
```

## 自动装配

PHP-DI 默认启用自动装配，通过反射自动解析构造函数和方法参数的类型提示。
