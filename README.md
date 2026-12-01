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

## 恢复与维护

从 GitHub 克隆后，在仓库根目录按上面的命令启动本地预览。

```powershell
git clone git@github.com:Ruikoto/ATSiege-Homepage.git
cd ATSiege-Homepage
```

- [AGENTS.md](AGENTS.md) 记录站点架构、邮件配置约定及修改后的验证步骤。
- [DESIGN.md](DESIGN.md) 是支持页面的设计参考。归档首页的样式在 `styles.css`。
- `品牌资产/ATSiegeLOGO/` 保留标志原图，`品牌资产/ChimeraBanner/` 保留各平台的封面原图。首页的社交分享图为 `og.png`。
- 发布前检查首页和邮件指南都能打开。新增公开路由时检查 `robots.txt` 和 `sitemap.xml`，修改 CSS 或 JavaScript 时更新引用中的缓存版本。

## 外部服务

- 网站发布配置、域名绑定和 DNS 在 Cloudflare 管理。恢复部署时，在 Cloudflare Pages 核对 Git 仓库连接、生产分支 `main` 和自定义域名 `atsiege.com`。
- 收件转发规则在 Cloudflare Email Routing 管理，发件身份及 SMTP 凭据在 Amazon SES 管理。客户端设置见 [邮件配置指南](https://atsiege.com/mail-setup/)。交接这些服务需要相应账户权限，SMTP 凭据通过管理员的安全渠道交接。
