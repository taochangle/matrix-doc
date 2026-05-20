# API 概览

Matrix 框架共 6 个核心类：

| 类 | 命名空间 | 职责 |
|---|---------|------|
| `Application` | `Matrix\` | 核心应用，继承 Container，处理请求流转 |
| `Container` | `Matrix\` | IoC 容器，依赖绑定与自动解析 |
| `Router` | `Matrix\` | 路由收集与分发 |
| `Pipeline` | `Matrix\` | 洋葱模型中间件栈 |
| `Request` | `Matrix\Http\` | HTTP 请求封装 |
| `Response` | `Matrix\Http\` | HTTP 响应封装 |

## 请求生命周期

```
index.php → new Request()
         → new Application()
         → $app->addGlobalMiddleware([...])
         → $app->loadRoutes('routes/web.php')
         → $app->handle($request)
              → Pipeline::send($request)
              → Pipeline::through(middlewares)
              → Pipeline::then(closure)
                   → Router::dispatch($request, $container)
                        → matchRoute() → callHandler()
                             → Container::make(Controller::class)
                             → Application::callMethod()
              → Response::send()
```
