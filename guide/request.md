# 请求

## 获取请求信息

```php
use Matrix\Http\Request;

public function index(Request $request): Response
{
    // 方法
    $method = $request->getMethod();  // 'GET' / 'POST'

    // 路径
    $path = $request->getPath();      // '/api/user'

    // Query 参数
    $page = $request->get('page', 1);

    // POST 参数
    $name = $request->post('name');

    // 所有 Query 参数
    $all = $request->all();

    // 路由参数
    $id = $request->route('id');
    $params = $request->routeParams();  // ['id' => '42']
}
```

## JSON 请求体

当 `Content-Type: application/json` 时，自动解析请求体。

```php
// 获取整个 JSON 数组
$data = $request->json();

// 获取指定 key
$name = $request->json('name');

// 带默认值
$age = $request->json('age', 18);
```

## 原始请求体

```php
$body = $request->getBody();  // php://input 原始内容
```

## 请求生命周期

1. `public/index.php` 创建 `Request` 实例
2. 交由 `Application::handle()` 处理
3. 经过全局中间件 Pipeline
4. Router 匹配路由后，通过 `dispatch()` 注入到控制器
5. 控制器中通过 `$request` 获取所有请求信息
