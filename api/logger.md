# Logger

`Matrix\Logger\Logger` 四级日志系统，debug 模式自动启用。

## 级别

`debug` / `info` / `warning` / `error`

## 使用

```php
use Matrix\Logger\Logger;

public function index(Logger $logger): Response
{
    $logger->info('查询用户');
    $logger->error('失败', ['id' => 1]);
}
```

## 输出

- 写入 `storage/logs/matrix.log`
- 推送到调试面板消息栏
