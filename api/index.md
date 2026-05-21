# API 概览

Matrix 是组件组装型微框架，核心粘合层：

| 类 | 命名空间 | 职责 |
|---|---------|------|
| `Application` | `Matrix\` | 内核：PHP-DI + FastRoute + Eloquent + DebugBar |
| `RouteCollector` | `Matrix\Routing\` | FastRoute 封装，路由注册 + 中间件 |
| `DebugBarMiddleware` | `Matrix\Middleware\` | DebugBar 全局中间件 |
| `JwtAuthMiddleware` | `Matrix\Middleware\` | JWT 鉴权中间件 |
| `Console` | `Matrix\Console\` | CLI 命令调度器 |

## 底层组件

| 组件 | 用途 |
|------|------|
| `php-di/php-di` | 依赖注入容器 |
| `nikic/fast-route` | 路由匹配引擎 |
| `symfony/http-foundation` | Request / Response |
| `illuminate/database` | Eloquent ORM |
| `robmorgan/phinx` | 数据库迁移 |
| `firebase/php-jwt` | JWT 鉴权 |
| `spatie/ignition` | 异常错误页 |
| `maximebf/debugbar` | 调试工具栏 |
| `symfony/var-dumper` | `dd()` / `dump()` |

## 请求生命周期

```
Request::createFromGlobals()
  → Application::handle($request)
    → Ignition 拦截异常
    → DebugBarMiddleware 包裹
    → FastRoute 路由匹配
    → PHP-DI call() 自动注入
    → DebugBar 注入 HTML 或 Header
  → Response::send()
```
