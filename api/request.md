# Request

## 获取信息

```php
$request->getMethod();                // GET / POST
$request->getPathInfo();              // /api/user/2
$request->get('q');                   // Query 参数
$request->post('name');               // POST 参数
$request->attributes->get('id');      // 路由参数
```

## JSON Body

```php
$request->getBody();          // 原始内容
$request->json();             // 解析为数组
$request->json('email');      // 按 key 取值
```
