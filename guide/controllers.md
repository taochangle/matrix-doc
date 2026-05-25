# 控制器

## 创建

```bash
./matrix make:controller Hello
# → app/Controllers/HelloController.php
```

## 依赖注入

容器自动解析构造和方法参数，无需手动绑定：

```php
namespace App\Controllers;

use App\Models\User;
use Matrix\View\Twig;

class IndexController
{
    public function index(Twig $twig): \Matrix\Http\Response
    {
        $users = User::all();

        return $twig->render('home.html.twig', ['users' => $users]);
    }
}
```

## 注册路由

```php
$router->get('/', [IndexController::class, 'index']);
```

## 可注入对象

| 类 | 说明 |
|---|------|
| `Request` | HTTP 请求 |
| `StandardDebugBar` | 调试面板实例（debug 模式） |
| `Twig` | Twig 模板引擎 |
| `Logger` | 日志实例 |

所有 `App\*` 业务类也可自动注入。
