# 中间件

中间件是一个可调用对象，接收 `Request` 和 `$next` 闭包，返回 `Response`。

## 编写中间件

```php
namespace App\Middlewares;

use Closure;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class GlobalLogger
{
    public function __invoke(Request $request, Closure $next): Response
    {
        $start = microtime(true);

        error_log(sprintf('[Matrix] --> %s %s', $request->getMethod(), $request->getPathInfo()));

        /** @var Response $response */
        $response = $next($request);

        $elapsed = round((microtime(true) - $start) * 1000, 2);
        $response->headers->set('X-Request-Time', sprintf('%sms', $elapsed));
        $response->headers->set('X-Powered-By', 'Matrix Framework');

        return $response;
    }
}
```

## 生成中间件

```bash
./matrix make:middleware Cors
```

这会创建 `app/Middlewares/Cors.php`，包含 `__invoke(Request, Closure): Response` 骨架。

## 使用场景

目前中间件需手动在控制器或路由闭包中调用。后续版本将提供 Pipeline 中间件栈支持。
