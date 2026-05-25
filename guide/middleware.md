# 中间件

## 全局中间件

`Application` 在 debug 模式下自动注册调试中间件。需要额外全局中间件时：

```php
$app->addGlobalMiddleware([new App\Middlewares\CorsMiddleware()]);
```

## 路由中间件

注册到特定路由：

```php
$router->middleware($jwt)->get('/api/users', [UserController::class, 'index']);
```

## 内置中间件

### 调试中间件（DebugBarMiddleware）

自动生效。HTML 响应时注入调试工具栏到 `</body>` 前；JSON 响应时在 Header 中传递调试 ID。

### JwtAuthMiddleware

```php
use Matrix\Middleware\JwtAuthMiddleware;

$jwt = new JwtAuthMiddleware('your-secret-key');
$router->middleware($jwt)->get('/api/users', [...]);
```

从 `Authorization: Bearer <token>` 提取 JWT，验证后挂载 `auth_user` 到 `$request->attributes`。

## 编写中间件

```php
namespace App\Middlewares;

use Closure;
use Matrix\Http\Request;
use Matrix\Http\Response;

class Cors
{
    public function __invoke(Request $request, Closure $next): Response
    {
        $response = $next($request);
        $response->headers->set('Access-Control-Allow-Origin', '*');
        return $response;
    }
}
```
