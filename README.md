# AI API 错误排查手册 · API error field guide

根据 HTTP 状态、响应特征和任务类型，判断检查顺序、重试条件及重复计费风险。

[打开工具](https://modb-api.github.io/ai-api-error-guide/) · [English](README.en.md) · [ModbAPI 模型和价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-error-guide&utm_content=readme)

## 示例

创建视频任务时若收到 504，先查询任务记录。查询类请求收到 429 时先看配额与限速信息，再判断是否等待。

## 使用方法

保留请求编号、发生时间和脱敏后的最小请求。按服务实际错误体判断原因，排查时不要公开用户内容或访问凭据。

下载仓库，直接打开 `index.html`，无需安装依赖或填写密钥。本地计算，输入内容不会上传。

## 配套资源

[模型指南](https://modb-api.github.io/ai-model-guide/) · [视频任务提交后怎样避免重复计费？](https://modb-api.github.io/ai-model-guide/guide-video-tasks.html) · [seedance2.5](https://modb-api.github.io/ai-model-guide/seedance2.5.html) · [grok-imagine-video](https://modb-api.github.io/ai-model-guide/grok-imagine-video.html) · [SSE 流式响应解析器 · LLM Stream Viewer](https://modb-api.github.io/llm-sse-viewer/) · [API 请求组装台](https://modb-api.github.io/ai-api-playground/)
