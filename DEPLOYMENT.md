# 部署指南

本指南介绍如何将 Web3 应用部署到生产环境。

## 📦 构建生产版本

### 1. 配置环境变量

创建生产环境配置文件 `.env.production`:

```env
VITE_CHAIN_ID=1
VITE_CHAIN_NAME=Ethereum Mainnet
VITE_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR_PRODUCTION_API_KEY
VITE_CONTRACT_ADDRESS=0x...
VITE_ALCHEMY_API_KEY=your_production_api_key
VITE_APP_NAME=Web3 React App
VITE_APP_VERSION=1.0.0
```

### 2. 构建

```bash
npm run build
```

构建产物将输出到 `dist/` 目录。

### 3. 本地预览

```bash
npm run preview
```

访问 `http://localhost:4173` 预览生产版本。

## 🚀 部署到 Vercel

Vercel 是最简单的部署方式，零配置即可使用。

### 方式一：通过 Vercel CLI

1. 安装 Vercel CLI:
```bash
npm i -g vercel
```

2. 登录 Vercel:
```bash
vercel login
```

3. 部署:
```bash
vercel
```

4. 生产环境部署:
```bash
vercel --prod
```

### 方式二：通过 GitHub 集成

1. 将代码推送到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 点击 "New Project"
4. 导入你的 GitHub 仓库
5. 配置环境变量
6. 点击 "Deploy"

**环境变量配置**:
- 在 Vercel 项目设置中添加环境变量
- 使用 `VITE_` 前缀的变量会自动在构建时注入

## 🌐 部署到 Netlify

### 方式一：通过 Netlify CLI

1. 安装 Netlify CLI:
```bash
npm i -g netlify-cli
```

2. 登录:
```bash
netlify login
```

3. 初始化:
```bash
netlify init
```

4. 部署:
```bash
netlify deploy --prod
```

### 方式二：通过 Git 集成

1. 将代码推送到 GitHub
2. 访问 [netlify.com](https://netlify.com)
3. 点击 "New site from Git"
4. 选择仓库
5. 配置构建设置:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. 添加环境变量
7. 点击 "Deploy site"

## 📱 部署到 GitHub Pages

1. 安装 `gh-pages`:
```bash
npm install --save-dev gh-pages
```

2. 在 `package.json` 添加:
```json
{
  "homepage": "https://yourusername.github.io/your-repo",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. 更新 `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/your-repo/',
  // ... 其他配置
})
```

4. 部署:
```bash
npm run deploy
```

## ☁️ 部署到 AWS S3 + CloudFront

### 1. 构建应用
```bash
npm run build
```

### 2. 创建 S3 Bucket

```bash
aws s3 mb s3://your-bucket-name
```

### 3. 上传文件

```bash
aws s3 sync dist/ s3://your-bucket-name --delete
```

### 4. 配置 S3 静态网站托管

```bash
aws s3 website s3://your-bucket-name \
  --index-document index.html \
  --error-document index.html
```

### 5. 设置 Bucket 策略

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    }
  ]
}
```

### 6. 配置 CloudFront（可选）

通过 AWS Console 创建 CloudFront 分发，提高全球访问速度。

## 🐳 Docker 部署

### 1. 创建 Dockerfile

```dockerfile
FROM node:18-alpine as builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### 2. 创建 nginx.conf

```nginx
events {
  worker_connections 1024;
}

http {
  include /etc/nginx/mime.types;
  default_type application/octet-stream;

  server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    location / {
      try_files $uri $uri/ /index.html;
    }
  }
}
```

### 3. 构建镜像

```bash
docker build -t web3-react-app .
```

### 4. 运行容器

```bash
docker run -p 80:80 web3-react-app
```

## 🔧 环境变量配置

### 开发环境
`.env.development`:
```env
VITE_CHAIN_ID=11155111
VITE_CHAIN_NAME=Sepolia Testnet
VITE_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/DEV_API_KEY
```

### 生产环境
`.env.production`:
```env
VITE_CHAIN_ID=1
VITE_CHAIN_NAME=Ethereum Mainnet
VITE_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/PROD_API_KEY
```

**重要**: 
- 不要将 `.env` 文件提交到 Git
- 在部署平台的设置中配置环境变量
- 使用不同的 API 密钥用于开发和生产

## 📊 性能优化

### 1. 代码分割

Vite 自动进行代码分割，但你可以手动优化：

```typescript
// 懒加载组件
const LazyComponent = lazy(() => import('./LazyComponent'))
```

### 2. 压缩资源

在 `vite.config.ts` 中启用压缩：

```typescript
export default defineConfig({
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
  },
})
```

### 3. 资源优化

- 使用 WebP 格式图片
- 启用 gzip/brotli 压缩
- 配置 CDN

## 🔒 安全配置

### 1. HTTPS

确保生产环境使用 HTTPS。大多数部署平台默认提供。

### 2. 环境变量

敏感信息使用环境变量，不要硬编码。

### 3. CSP 头

配置内容安全策略：

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               connect-src 'self' https://*.alchemy.com">
```

## 📈 监控和分析

### 添加 Google Analytics

```typescript
// src/utils/analytics.ts
export const initAnalytics = () => {
  // Google Analytics 初始化代码
}
```

### 错误追踪

推荐使用 Sentry：

```bash
npm install @sentry/react
```

```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: import.meta.env.MODE,
});
```

## 🧪 部署前检查清单

- [ ] 所有环境变量已配置
- [ ] 构建成功无错误
- [ ] 生产环境预览正常
- [ ] MetaMask 连接测试
- [ ] 合约交互测试
- [ ] 移动端适配检查
- [ ] 性能测试
- [ ] 安全审计
- [ ] 备份旧版本

## 🔄 CI/CD

### GitHub Actions 示例

创建 `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 📞 获取帮助

如遇到部署问题：

1. 检查构建日志
2. 验证环境变量
3. 查看平台文档
4. 提交 Issue

---

祝部署顺利！🚀

