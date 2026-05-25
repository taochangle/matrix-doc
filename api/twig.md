# Twig 模板

`Matrix\View\Twig` 封装 Twig 3.x。

## 配置

```php
$app = new Application([
    'views_path' => __DIR__ . '/../views',
]);
```

绑定到容器 `Twig::class`。

## 渲染

```php
use Matrix\View\Twig;

$twig = $app->getContainer()->get(Twig::class);
return $twig->render('home.html.twig', ['title' => 'Matrix']);
```

## 模板示例

```twig
{# views/home.html.twig #}
<!DOCTYPE html>
<html>
<head><title>{{ title }}</title></head>
<body><h1>{{ title }}</h1></body>
</html>
```
