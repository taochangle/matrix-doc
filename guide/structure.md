# 目录结构

## matrix-framework (核心库)

```
matrix-framework/
├── composer.json
└── src/
    ├── Application.php     # 核心应用类，继承 Container
    ├── Container.php       # IoC 容器
    ├── Pipeline.php        # 洋葱模型中间件栈
    ├── Router.php          # 路由收集与分发
    └── Http/
        ├── Request.php     # HTTP 请求封装
        └── Response.php    # HTTP 响应封装
```

## matrix-app (应用脚手架)

```
matrix-app/
├── composer.json
├── app/
│   ├── Controllers/        # 控制器
│   ├── Middlewares/        # 中间件
│   └── Services/           # 业务服务层
├── public/
│   └── index.php           # 单一入口
├── routes/
│   └── web.php             # 路由注册文件
└── vendor/
    └── matrix/
        └── framework -> ../../../matrix-framework   # 软链接
```
