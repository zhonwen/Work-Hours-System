# API 文档

接口文档由 Springdoc OpenAPI 根据代码注解生成，规范为 OpenAPI 3。后端启动后访问。

## 访问地址

| 用途 | 地址 |
|------|------|
| Swagger UI | http://localhost:8080/swagger-ui.html |
| OpenAPI JSON | http://localhost:8080/v3/api-docs |
| OpenAPI YAML | http://localhost:8080/v3/api-docs.yaml |

接口按 Controller 上的 `@Tag` 分组，仅扫描 `com.gsms.gsms.controller` 下、路径为 `/api/**` 的接口。

## 调用需认证的接口

除登录、注册、验证码外，接口需要 JWT。

1. 调用 `POST /api/users/login` 获取 Token。
2. 在 Swagger UI 右上角点击 **Authorize**。
3. 输入 Token 本身，不要加 `Bearer ` 前缀。
4. 确认后即可调试其余接口。

## 在 Swagger UI 中调试

1. 展开接口，点击 **Try it out**。
2. 填写参数后点击 **Execute**。
3. 查看响应体与状态码。

## 注解

分组、接口说明与模型字段通过下列注解维护。注解变更后重新启动，文档随之更新。

```java
@Tag(name = "工时管理接口", description = "工时记录相关的API接口")
@Operation(summary = "创建工时记录", description = "登记一条工时")
@Schema(description = "工时数")
```
