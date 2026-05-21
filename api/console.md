# Console / CLI

`Matrix\Console\Console` 是 CLI 命令调度器。

## 内置命令

| 命令 | 说明 |
|------|------|
| `./matrix serve [host] [port]` | 启动 PHP 内置服务器 |
| `./matrix migrate` | 运行 Phinx 数据库迁移 |
| `./matrix make:controller <Name>` | 生成控制器 |
| `./matrix make:middleware <Name>` | 生成中间件 |
| `./matrix help` | 列出所有命令 |

## 开发服务器

```bash
./matrix serve              # → http://0.0.0.0:8000
./matrix serve 0.0.0.0 4000 # → http://0.0.0.0:4000
```

使用 `public/router.php` 做路由器，自动处理 DebugBar 静态资源。

## 数据库迁移

```bash
# 创建迁移
vendor/bin/phinx create CreateUsersTable -c config/phinx.php

# 执行迁移
./matrix migrate
```
