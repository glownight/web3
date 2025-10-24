# 🚀 从这里开始！

欢迎使用 Web3 React TypeScript 项目！这是你的项目启动指南。

## ⚡ 30 秒快速启动

```bash
# 1. 安装依赖（仅需一次）
npm install

# 2. 启动开发服务器
npm run dev

# 3. 打开浏览器访问 http://localhost:3000
# 4. 点击"连接钱包"开始使用！
```

就这么简单！🎉

---

## 📚 我应该先看什么？

### 🆕 如果你是新手

**第一步**: [QUICKSTART.md](./QUICKSTART.md) - 5分钟快速入门  
**第二步**: [TUTORIAL.md](./TUTORIAL.md) - 详细的入门教程  
**第三步**: 开始修改代码，尝试添加功能！

### 👨‍💻 如果你是开发者

**第一步**: [ARCHITECTURE.md](./ARCHITECTURE.md) - 了解项目架构  
**第二步**: [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) - 查看项目总览  
**第三步**: 查看 `src/` 目录下的代码实现

### 🚀 如果你要部署

**第一步**: [DEPLOYMENT.md](./DEPLOYMENT.md) - 完整的部署指南  
**第二步**: 配置生产环境变量  
**第三步**: 构建并部署！

---

## 🎯 项目核心功能

### ✅ 已经可以使用的功能

1. **钱包连接**
   - 文件: `src/components/WalletConnect/`
   - Hook: `useWeb3`
   - 功能: 连接 MetaMask，显示地址和余额

2. **网络切换**
   - 文件: `src/components/NetworkSwitcher/`
   - 功能: 在不同区块链网络之间切换

3. **合约交互**
   - Hook: `useContract`
   - 示例: `src/examples/ContractExample.tsx`
   - 功能: 读写智能合约

4. **代币余额查询**
   - Hook: `useTokenBalance`
   - 功能: 查询 ERC20 代币余额

---

## 📁 重要文件位置

### 🎨 组件
```
src/components/
├── WalletConnect/      # 钱包连接
├── NetworkSwitcher/    # 网络切换
└── TransactionHistory/ # 交易历史
```

### 🔧 Hooks（业务逻辑）
```
src/hooks/
├── useWeb3.ts          # Web3 核心
├── useContract.ts      # 合约交互
└── useTokenBalance.ts  # 代币余额
```

### ⚙️ 配置
```
src/config/index.ts     # 所有配置在这里
```

### 🛠️ 工具函数
```
src/utils/
├── format.ts           # 格式化工具
└── contract.ts         # 合约工具
```

---

## 🎮 常用命令

```bash
# 开发
npm run dev              # 启动开发服务器
npm run build            # 构建生产版本
npm run preview          # 预览生产版本

# 代码质量
npm run lint             # 检查代码
npm run lint:fix         # 自动修复问题
npm run type-check       # TypeScript 检查
npm run format           # 格式化代码
```

---

## 🔧 配置说明

### 环境变量（可选）

如果需要自定义配置，复制并编辑环境变量：

```bash
cp env.example .env
```

**常用配置**:
- `VITE_CHAIN_ID` - 默认网络 ID
- `VITE_RPC_URL` - RPC 节点地址
- `VITE_CONTRACT_ADDRESS` - 合约地址

💡 **提示**: 不配置也可以正常使用，将使用默认值

---

## 🎨 修改样式

### 全局样式
编辑 `src/styles/globals.css`

### 组件样式
每个组件都有自己的 `.module.css` 文件

### 设计变量
```css
/* 在 globals.css 中修改 */
:root {
  --color-primary: #3b82f6;  /* 主色调 */
  --spacing-md: 1rem;         /* 间距 */
  /* ... 更多变量 */
}
```

---

## 📖 完整文档列表

| 文档 | 内容 | 适合 |
|------|------|------|
| [README.md](./README.md) | 项目介绍 | 所有人 |
| [QUICKSTART.md](./QUICKSTART.md) | 5分钟入门 | 新手 |
| [TUTORIAL.md](./TUTORIAL.md) | 详细教程 | 学习者 |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | 架构设计 | 开发者 |
| [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) | 项目总览 | 开发者 |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | 部署指南 | 运维 |
| [FAQ.md](./FAQ.md) | 常见问题 | 遇到问题时 |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | 贡献指南 | 贡献者 |
| [SECURITY.md](./SECURITY.md) | 安全政策 | 安全相关 |

---

## 🆘 遇到问题？

### 1. 钱包连接不上
- 确保安装了 MetaMask
- 确保 MetaMask 已解锁
- 刷新页面重试

### 2. 找不到某个文件
- 使用路径别名: `@/` 代表 `src/`
- 例如: `import { useWeb3 } from '@/hooks'`

### 3. TypeScript 报错
- 运行 `npm run type-check` 查看详细错误
- 检查类型导入是否正确

### 4. 样式不生效
- 确保导入了 `.module.css` 文件
- 使用 `styles.className` 而不是字符串

### 5. 其他问题
查看 [FAQ.md](./FAQ.md) 或在 GitHub 创建 Issue

---

## 🎯 下一步做什么？

### 初学者路径
1. ✅ 启动项目（你已经完成了！）
2. 📖 阅读 [QUICKSTART.md](./QUICKSTART.md)
3. 🎓 跟随 [TUTORIAL.md](./TUTORIAL.md)
4. 🎨 修改样式，看看效果
5. 🔧 尝试添加新功能

### 开发者路径
1. ✅ 启动项目
2. 🏗️ 阅读 [ARCHITECTURE.md](./ARCHITECTURE.md)
3. 🔍 研究 Hooks 实现
4. 🎨 创建自定义组件
5. 🚀 集成你的智能合约

### 部署路径
1. ✅ 本地测试
2. 🔧 配置生产环境变量
3. 🏗️ 运行 `npm run build`
4. 🚀 部署到 Vercel/Netlify
5. ✅ 测试生产环境

---

## 💡 快速提示

### 添加新组件
```bash
mkdir src/components/MyComponent
# 然后创建 .tsx 和 .module.css 文件
```

### 使用 Web3 功能
```typescript
import { useWeb3 } from '@/hooks'

function MyComponent() {
  const { address, balance, connect } = useWeb3()
  // 使用钱包功能...
}
```

### 调用合约
```typescript
import { useContract } from '@/hooks'

const { readContract } = useContract(provider)
const result = await readContract({
  contractAddress: '0x...',
  abi: [...],
  method: 'balanceOf',
  params: [address]
})
```

---

## 🌟 项目特色

- ⚡ **极速开发** - Vite HMR 秒级响应
- 🛡️ **类型安全** - 完整的 TypeScript 支持
- 🎨 **现代设计** - 响应式 + 暗色模式
- 📚 **文档齐全** - 11 个文档文件
- 🔧 **开箱即用** - 零配置启动
- 🏗️ **架构清晰** - 组件化 + Hook 模式

---

## 🎉 准备好了吗？

现在运行：

```bash
npm run dev
```

然后打开浏览器，开始你的 Web3 之旅！🚀

---

**有问题？** 查看 [FAQ.md](./FAQ.md) 或创建 Issue  
**想贡献？** 查看 [CONTRIBUTING.md](./CONTRIBUTING.md)  
**要部署？** 查看 [DEPLOYMENT.md](./DEPLOYMENT.md)

祝你编码愉快！✨

