# API 概览

Matrix 核心粘合层：

| 类 | 命名空间 | 职责 |
|---|---------|------|
| `Application` | `Matrix\` | 内核：容器 + 路由 + ORM + 调试 |
| `RouteCollector` | `Matrix\Routing\` | 路由注册 + 中间件 |
| `DebugBarMiddleware` | `Matrix\Middleware\` | 调试面板全局中间件 |
| `JwtAuthMiddleware` | `Matrix\Middleware\` | JWT Bearer Token 验证 |
| `Console` | `Matrix\Console\` | CLI 命令调度 |
| `Twig` | `Matrix\View\` | Twig 模板渲染 |
| `Logger` | `Matrix\Logger\` | 文件日志 + 调试面板联动 |

## 请求生命周期

```
public/index.php
    → 创建 Application（容器 + ORM + 调试 + Twig）
    → config/bootstrap.php（环境变量 + 全局中间件）
    → loadRoutes('routes/web.php')
    → handle($request)
        → 路由匹配
        → 控制器注入调用
        → 全局中间件洋葱
        → 调试面板注入 HTML / Header
    → $response->send()
```
