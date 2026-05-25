# IoC 容器

Matrix 内置依赖注入容器，通过反射自动解析。

## 自动注入

```php
class UserController
{
    public function __construct(protected UserService $service) {}

    public function index(Request $request, Logger $logger): Response
    {
        $logger->info('请求');
    }
}
```

## 绑定实例

```php
$app->getContainer()->set('key', $value);
```

## 调试面板访问

```php
$app->getDebugBar()?->getCollector('messages')?->info('消息');
```
