# 安装

Matrix 分为三个独立仓库：

| 仓库 | 用途 | 使用者 |
|------|------|--------|
| `matrix-framework` | 核心框架库（Composer 包 `taochangle/matrix-framework`） | 自动依赖 |
| `matrix-app` | 应用脚手架，依赖 framework | 所有人 |
| `matrix-doc` | 文档站源码 | 文档维护者 |

## 创建新项目

使用者只需克隆 `matrix-app`，framework 作为 Composer 依赖自动安装：

```bash
git clone https://github.com/taochangle/matrix-app.git my-project
cd my-project
composer install
php -S 0.0.0.0:8000 -t public
```

`composer install` 会自动下载 `taochangle/matrix-framework` 到 `vendor/`，无需手动操作 framework 仓库。

## 项目结构

```
my-project/
├── app/
│   ├── Controllers/      # 你的控制器
│   ├── Middlewares/      # 你的中间件
│   └── Services/         # 你的业务服务
├── public/
│   └── index.php         # 单一入口
├── routes/
│   └── web.php           # 路由定义
├── vendor/
│   └── taochangle/
│       └── matrix-framework/    # 框架源码（自动安装）
└── composer.json
```

## 环境要求

- PHP >= 8.1
- Composer >= 2.0

## 验证安装

```bash
cd my-project
php -S 0.0.0.0:8000 -t public
curl http://localhost:8000/            # 欢迎页
curl http://localhost:8000/api/user     # 用户列表
curl http://localhost:8000/api/user/2   # 单个用户
```
