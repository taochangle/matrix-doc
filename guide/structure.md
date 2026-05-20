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
└── composer.json
```

## 入口文件

`public/index.php` 是应用唯一入口，负责初始化 Application、注册中间件、加载路由并处理请求。

## 路由文件

`routes/web.php` 中 `$router` 变量可用，在此注册所有路由。

## 控制器

放在 `app/Controllers/` 下，通过 `[ClassName::class, 'method']` 注册到路由。构造函数的依赖由 IoC 容器自动解析。
