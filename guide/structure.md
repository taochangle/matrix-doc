# 目录结构

```
my-project/
├── app/
│   ├── Controllers/      # 控制器
│   ├── Middlewares/      # 中间件
│   └── Services/         # 业务服务
├── public/
│   └── index.php         # 单一入口
├── routes/
│   └── web.php           # 路由定义
├── vendor/               # Composer 依赖
├── matrix                # CLI 入口脚本
├── Dockerfile
├── docker-compose.yml
└── composer.json
```

## 入口文件

`public/index.php` 使用 `Request::createFromGlobals()` 捕获请求，交由 `Application::handle()` 处理，最后 `$response->send()` 输出。

## 路由文件

`routes/web.php` 中 `$router` 为 `Matrix\Routing\RouteCollector` 实例，提供 `get/post/put/delete` 方法注册路由。

## 控制器

放在 `app/Controllers/` 下。PHP-DI 自动解析构造函数和方法参数 — `Request`、`JsonResponse` 等 Symfony 组件与你的业务服务类均可自动注入。
