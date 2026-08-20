# ATSiege Archive

ATSiege 的长期官方主页与视频内容归档入口。项目使用原生 HTML、CSS 和少量 JavaScript，无构建步骤、无运行时依赖。

## 本地预览

请通过任意静态文件服务器运行项目，例如：

```powershell
python -m http.server 8080
```

然后访问 `http://localhost:8080/`。

## 页面

- `/`：ATSiege 视频内容归档主页
- `/mail-setup/`：Thunderbird 邮箱客户端配置教程

## 部署到 Cloudflare Pages

1. 在 Cloudflare Dashboard 中创建 Pages 项目并连接此仓库。
2. Framework preset 选择 `None`。
3. Build command 留空。
4. Build output directory 填写 `/`。
5. 部署完成后，将 `atsiege.com` 添加为 Custom domain。

仓库根目录就是完整的发布目录。`_headers` 会由 Cloudflare Pages 自动读取，用于设置基础安全与缓存响应头。
