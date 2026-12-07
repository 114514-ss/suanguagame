# WebLLM 运行时来源与许可

- 组件：@mlc-ai/web-llm v0.2.88
- 许可：Apache License 2.0
- 上游：https://github.com/mlc-ai/web-llm
- 本地文件：本目录 `web-llm.js` 为上游 npm 包的浏览器 ESM 构建压缩副本，供离线加载核心运行时使用。
- 模型权重与模型库由 WebLLM 在用户主动加载模型时下载，并保存在浏览器官方模型缓存中；本项目提供手动清除入口，业务数据绝不写入缓存。