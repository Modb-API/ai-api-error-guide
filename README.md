# AI API 错误排查手册 · API error field guide

根据 HTTP 状态、响应特征和任务类型，判断检查顺序、重试条件及重复计费风险。

[打开工具](https://kit.modbapi.com/ai-api-error-guide/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-error-guide&utm_content=readme&utm_term=markdown) · [English](README.en.md) · [ModbAPI 模型和价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-error-guide&utm_content=readme&utm_term=markdown)

## 示例

创建视频任务时若收到 504，先查询任务记录。查询类请求收到 429 时先看配额与限速信息，再判断是否等待。

## 使用方法

保留请求编号、发生时间和脱敏后的最小请求。按服务实际错误体判断原因，排查时不要公开用户内容或访问凭据。

下载仓库，直接打开 `index.html`，无需安装依赖或填写密钥。本地计算，输入内容不会上传。

## 配套资源

[模型指南](https://guide.modbapi.com/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-error-guide&utm_content=readme&utm_term=markdown) · [视频任务提交后怎样避免重复计费？](https://guide.modbapi.com/guide-video-tasks.html?utm_source=github&utm_medium=referral&utm_campaign=ai-api-error-guide&utm_content=readme&utm_term=markdown) · [seedance2.5](https://guide.modbapi.com/seedance2.5.html?utm_source=github&utm_medium=referral&utm_campaign=ai-api-error-guide&utm_content=readme&utm_term=markdown) · [grok-imagine-video](https://guide.modbapi.com/grok-imagine-video.html?utm_source=github&utm_medium=referral&utm_campaign=ai-api-error-guide&utm_content=readme&utm_term=markdown) · [SSE 流式响应解析器 · LLM Stream Viewer](https://kit.modbapi.com/llm-sse-viewer/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-error-guide&utm_content=readme&utm_term=markdown) · [API 请求组装台](https://kit.modbapi.com/ai-api-playground/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-error-guide&utm_content=readme&utm_term=markdown)

## Kit · 2026-12-23

仅粘贴已脱敏错误；只保留分类，立即丢弃原文。未知原因不推断，不代发重试。

- [429 限流与重试](https://kit.modbapi.com/ai-api-error-guide/rate-limits/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-error-guide&utm_content=readme&utm_term=markdown)
