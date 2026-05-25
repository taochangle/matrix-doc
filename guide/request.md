# 请求

## 获取信息

```php
$request->getMethod();       // GET / POST
$request->getPathInfo();     // /api/user/2
$request->get('q');           // Query 参数
$request->post('name');       // POST 参数
```

## JSON Body

```php
$request->getBody();          // 原始请求体
$request->json();             // 解析 JSON
$request->json('email');      // 按 key 取值
```

## 路由参数

```php
$id = $request->attributes->get('id');
```

## JWT 用户

通过 `JwtAuthMiddleware` 保护的路由：

```php
$authUser = $request->attributes->get('auth_user');
```
