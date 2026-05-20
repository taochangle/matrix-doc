# 控制器

## 定义控制器

控制器放在 `app/Controllers/` 下，推荐通过构造函数注入依赖：

```php
namespace App\Controllers;

use App\Services\UserService;
use Matrix\Http\Request;
use Matrix\Http\Response;

class UserController
{
    public function __construct(
        protected UserService $userService
    ) {}

    public function index(Request $request): Response
    {
        $users = $this->userService->getAll();
        return Response::json(['code' => 0, 'data' => $users]);
    }

    public function show(Request $request): Response
    {
        $id = (int) $request->route('id');
        $user = $this->userService->findById($id);

        if ($user === null) {
            return Response::json(['code' => 1, 'message' => 'Not found'], 404);
        }

        return Response::json(['code' => 0, 'data' => $user]);
    }
}
```

## 注册到路由

```php
use App\Controllers\UserController;

$router->get('/api/user', [UserController::class, 'index']);
$router->get('/api/user/{id}', [UserController::class, 'show']);
```

## 依赖自动解析

控制器构造函数的参数由 IoC 容器自动解析：

1. 类型提示为 `Matrix\Http\Request` → 注入当前请求实例
2. 类型提示为其他类 → 从容器中 `make()` 解析
3. 内置类型（string/int 等）→ 需要提供默认值

## 方法参数

控制器方法参数同样支持自动解析：

```php
public function store(Request $request, UserService $service): Response
{
    // $request 自动注入，$service 从容器解析
}
```
