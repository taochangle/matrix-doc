# 中间件

## 洋葱模型

Matrix 的中间件采用洋葱模型（Pipeline），请求从外层逐层进入，响应从内层逐层返回。

```
Request → [Middleware 1] → [Middleware 2] → [Core Handler] → Response
```

## 编写中间件

中间件是一个可调用对象（推荐 `__invoke` 类），接收 `Request` 和 `$next` 闭包，返回 `Response`：

```php
namespace App\Middlewares;

use Closure;
use Matrix\Http\Request;
use Matrix\Http\Response;

class GlobalLogger
{
    public function __invoke(Request $request, Closure $next): Response
    {
        $start = microtime(true);

        // 请求前
        error_log(sprintf('[Matrix] --> %s %s', $request->getMethod(), $request->getPath()));

        // 调用下一层
        $response = $next($request);

        // 响应后
        $elapsed = round((microtime(true) - $start) * 1000, 2);
        $response->setHeader('X-Request-Time', sprintf('%sms', $elapsed));

        return $response;
    }
}
```

## 注册全局中间件

在 `public/index.php` 中注册，所有请求都会经过：

```php
$app->addGlobalMiddleware([
    new App\Middlewares\GlobalLogger(),
    new App\Middlewares\CorsMiddleware(),
]);
```

中间件按数组顺序执行，先注册的在最外层。
