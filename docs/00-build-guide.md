## 本地构建与预览

### 前置条件

- [Node.js](https://nodejs.org/) >= 16
- [pnpm](https://pnpm.io/)（若未安装：`npm install -g pnpm`）

### 1. 安装依赖

```bash
pnpm install
```

### 2. 构建站点

```bash
pnpm build

pnpm run build && pnpm run preview
```

构建完成后，HTML 静态站点输出到 `build/site/` 目录。

### 3. 本地预览

**方式 A — 直接浏览器打开**

双击打开 `build/site/index.html` 即可。

**方式 B — 轻量 HTTP 服务**

```bash
pnpm dlx serve build/site
```

访问 http://localhost:3000

**方式 C — Nginx**

在 `nginx.conf` 中添加：

```nginx
server {
    listen 80;
    server_name localhost;
    root /path/to/zest-manual/build/site;
    index index.html;

    location / {
        try_files $uri $uri/ $uri.html =404;
    }
}
```
