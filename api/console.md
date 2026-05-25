# Console

`Matrix\Console\Console` CLI 命令调度器。

## 内置命令

| 命令 | 说明 |
|------|------|
| `./matrix serve` | 启动开发服务器 |
| `./matrix migrate` | 运行数据库迁移 |
| `./matrix make:migration <Name>` | 创建迁移文件 |
| `./matrix make:controller <Name>` | 创建控制器 |
| `./matrix make:middleware <Name>` | 创建中间件 |

## 迁移

```bash
# 创建迁移
./matrix make:migration CreateUsersTable

# 执行
./matrix migrate
```
