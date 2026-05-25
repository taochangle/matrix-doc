# 目录结构

```
my-project/
├── app/
│   ├── Controllers/      # 控制器
│   ├── Middlewares/      # 中间件
│   ├── Models/           # ORM 模型
│   └── Services/         # 业务服务
├── config/
│   ├── bootstrap.php     # 启动配置（环境、中间件、JWT）
│   ├── database.php      # 数据库连接配置
│   └── phinx.php         # 数据库迁移配置
├── database/
│   └── migrations/       # 迁移文件
├── public/
│   ├── index.php         # 单一入口
│   └── router.php        # 内置服务器路由
├── routes/
│   └── web.php           # 路由定义
├── storage/
│   ├── logs/             # 日志文件
│   └── cache/twig/       # Twig 模板缓存
├── views/                # Twig 模板
├── vendor/               # 依赖（自动安装）
├── matrix                # CLI 入口
├── Dockerfile
└── docker-compose.yml
```
