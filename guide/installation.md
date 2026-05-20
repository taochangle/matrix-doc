# 安装

Matrix 分为三个独立仓库：

| 仓库 | 用途 | 使用者 |
|------|------|--------|
| `matrix-framework` | 核心框架库（Composer 包 `matrix/framework`） | 自动依赖 |
| `matrix-app` | 应用脚手架，依赖 framework | 所有人 |
| `matrix-doc` | 文档站源码 | 文档维护者 |

## 创建新项目

使用者只需克隆 `matrix-app`，framework 作为 Composer 依赖自动安装：

```bash
git clone <matrix-app-repo-url> my-project
cd my-project
composer install
php -S 0.0.0.0:8000 -t public
```

`composer install` 会自动下载 `matrix/framework` 到 `vendor/`，无需手动操作 framework 仓库。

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
│   └── matrix/
│       └── framework/    # 框架源码（自动安装）
└── composer.json
```

## 开发框架本身

如果你需要同时修改 framework 和 app，克隆两个仓库并排，使用本地软链接：

```bash
git clone <matrix-framework-repo-url>
git clone <matrix-app-repo-url>
```

确保 `matrix-app/composer.json` 中配置了 `path` 仓库：

```json
{
    "repositories": [
        {
            "type": "path",
            "url": "../matrix-framework"
        }
    ],
    "require": {
        "matrix/framework": "*@dev"
    }
}
```

```bash
cd matrix-app
composer install
```

这会在 `vendor/matrix/framework` 创建指向 `../../../matrix-framework/` 的软链接，修改 framework 代码立即在 app 端生效。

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
