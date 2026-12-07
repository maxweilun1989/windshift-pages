# WindShift · GitHub Pages 站点

为 App Store Connect 上架准备的静态页面：**隐私政策** + **支持页面**，四语（zh-Hant / zh-Hans / en / ja）自动切换，纯静态无依赖。

## 文件

| 文件 | 用途 | 填到 ASC |
|---|---|---|
| `privacy.html` | 隐私政策（Data Not Collected 口径） | App 隐私 → Privacy Policy URL |
| `support.html` | 支持中心（联系邮箱 + FAQ） | App 信息 → Support URL |
| `index.html` | 落地页（可选，作为 Pages 首页） | 不填 |
| `style.css` / `app.js` | 样式与语言切换 | — |

## 已填写的署名与联系邮箱

| 项 | 值 |
|---|---|
| 版权人 / 署名 | 魏倫（繁）/ 魏伦（简）/ Lun Wei（en）/ 魏倫（ja） |
| 联系邮箱 | lun.wei@outlook.com |
| 版权声明 | © 2026 Lun Wei |

> 版权署名与 ASC 的 Copyright 字段一致（`© 2026 Lun Wei`）。如需更换，全局搜索替换 `Lun Wei`、`魏倫`、`魏伦` 与 `lun.wei@outlook.com` 即可。

## 部署到 GitHub Pages

1. 新建一个 **public** 仓库（例如 `windshift`），把这 5 个文件 push 到仓库根目录。
2. 打开仓库 `Settings → Pages`，`Source` 选 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)`，保存。
3. 等待 1 分钟构建完成，得到的地址形如：
   - `https://<你的用户名>.github.io/<仓库名>/privacy.html`
   - `https://<你的用户名>.github.io/<仓库名>/support.html`
4. 把这两个 URL 分别填入 App Store Connect 的「隐私政策网址」和「支持网址」。

## 校验

- 浏览器打开两个页面，确认能切换四语、链接可点、邮箱正确。
- 确认两个 URL 无需登录即可访问（Apple 要求「fully functional URL」）。
- 隐私政策内容与 ASC 的「Data Not Collected」口径一致：无账号、无服务器、无云同步、无第三方 SDK、数据只存本地。
