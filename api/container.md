# 依赖注入

Matrix 内置 IoC 容器，自动解析构造与方法参数。通过反射完成依赖注入。

## 自动装配

容器默认启用自动装配：

```php
class UserController
{
    public function __construct(UserService $service) {}
}
// $controller = $app->getContainer()->get(UserController::class);
// UserService 由容器自动创建并注入
```

## 绑定

```php
// 实例
$app->getContainer()->set('key', $value);

// 接口 → 实现（需要手动绑定）
$app->getContainer()->set(Interface::class, new Impl());
```
