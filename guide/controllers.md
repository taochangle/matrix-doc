# 控制器

## 定义控制器

放在 `app/Controllers/` 下，PHP-DI 自动解析构造函数依赖：

```php
namespace App\Controllers;

use App\Services\UserService;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class UserController
{
    public function __construct(
        protected UserService $userService  // ← PHP-DI 自动注入
    ) {}

    public function index(): Response
    {
        return new JsonResponse([
            'code' => 0,
            'data' => $this->userService->getAll(),
        ]);
    }

    public function show(Request $request): Response  // ← Request 自动注入
    {
        $id = (int) $request->attributes->get('id');
        $user = $this->userService->findById($id);

        if ($user === null) {
            return new JsonResponse(['code' => 1, 'message' => 'Not found'], 404);
        }

        return new JsonResponse(['code' => 0, 'data' => $user]);
    }
}
```

## 注册到路由

```php
use App\Controllers\UserController;

$router->get('/api/user', [UserController::class, 'index']);
$router->get('/api/user/{id:\d+}', [UserController::class, 'show']);
```

## 依赖注入

方法参数支持自动注入：

```php
public function store(Request $request, UserService $service, Logger $logger): Response
{
    // $request  → Symfony Request 实例
    // $service  → 从容器解析（与构造函数是同一实例，因为 UserService 无单例声明）
    // $logger   → 从容器解析
}
```

## 返回值

控制器方法可返回：
- `Response` / `JsonResponse` / `RedirectResponse` → 直接输出
- `string` → 自动包装为 200 Response
