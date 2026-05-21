# API 概览

Matrix 是一个组件组装型微框架，核心粘合层仅 3 个类：

| 类 | 命名空间 | 职责 |
|---|---------|------|
| `Application` | `Matrix\` | 核心应用，整合 PHP-DI + FastRoute + Symfony |
| `RouteCollector` | `Matrix\Routing\` | FastRoute 封装，提供路由注册 API |
| `Console` | `Matrix\Console\` | CLI 命令调度器 |

底层组件：

| 组件 | 用途 |
|------|------|
| `php-di/php-di` | 依赖注入容器，自动装配 |
| `nikic/fast-route` | 路由匹配引擎 |
| `symfony/http-foundation` | Request / Response 系列 |

## 请求生命周期

```
Request::createFromGlobals()
    → Application::handle($request)
        → FastRoute\simpleDispatcher 路由匹配
        → NOT_FOUND / METHOD_NOT_ALLOWED / FOUND
        → RouteCollector → handler
        → PHP-DI call() 自动注入
        → Controller 返回 Response
    → $response->send()
```
