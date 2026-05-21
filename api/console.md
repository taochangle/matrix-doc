# Console

`Matrix\Console\Console` 是 CLI 命令调度器。

## register()

```php
public function register(string $name, Closure $handler, string $description = ''): void
```

注册命令。

```php
$console->register('serve', function (array $args) {
    // $args = argv 剩余参数
    return 0; // exit code
}, '启动开发服务器');
```

## run()

```php
public function run(array $argv): int
```

解析 `$argv`，执行对应命令或显示帮助。

## 内置命令

| 命令 | 说明 |
|------|------|
| `./matrix serve [host] [port]` | 启动 PHP 内置服务器 |
| `./matrix make:controller <Name>` | 生成控制器文件 |
| `./matrix make:middleware <Name>` | 生成中间件文件 |
| `./matrix help` | 列出所有命令 |
