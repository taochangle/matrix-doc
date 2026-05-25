# 快速开始

## 环境要求

- [Docker](https://www.docker.com/)（推荐）
- 或 PHP >= 8.1 + Composer >= 2.0

## 创建项目

```bash
git clone https://github.com/taochangle/matrix-app.git my-project
cd my-project
docker compose up -d
```

没有 Docker？手动启动：

```bash
composer install
./matrix serve
```

访问 `http://localhost:8000/`。

## CLI 命令

```bash
./matrix serve                    # 启动开发服务器
./matrix migrate                  # 运行数据库迁移
./matrix make:migration <Name>    # 创建迁移文件
./matrix make:controller <Name>   # 生成控制器
./matrix make:middleware <Name>   # 生成中间件
```

## 调试工具

**调试面板** — 访问任意 HTML 页面，底部直接出现调试工具条：
- 消息日志、请求时间线、SQL 查询、内存占用
- 无需安装任何浏览器插件

**异常页面** — 异常自动呈现调用栈 + 代码片段

**dd() / dump()** — 格式化变量输出，全项目可用

## Twig 模板

```php
use Matrix\View\Twig;

$twig = $app->getContainer()->get(Twig::class);
return $twig->render('home.html.twig', ['title' => 'Hello']);

// 在控制器中注入
public function index(Twig $twig): Response { ... }
```

## 数据库

```php
use App\Models\User;

$users = User::all();
$user  = User::find(1);
```
