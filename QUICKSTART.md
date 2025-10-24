# 快速开始指南

本指南将帮助你在 5 分钟内启动并运行项目。

## 📋 前置要求

在开始之前，确保你已安装：

- **Node.js** (v18 或更高版本)
- **npm** 或 **yarn** 或 **pnpm**
- **MetaMask** 浏览器扩展

## 🚀 快速启动（3 步）

### 1️⃣ 安装依赖

```bash
npm install
```

### 2️⃣ 启动开发服务器

```bash
npm run dev
```

### 3️⃣ 打开浏览器

访问 `http://localhost:3000`

就这么简单！🎉

## 🔧 配置（可选）

### 环境变量配置

如果你想连接特定的网络或使用自己的 RPC 节点：

1. 复制环境变量示例文件：
```bash
cp env.example .env
```

2. 编辑 `.env` 文件：
```env
# 主网配置示例
VITE_CHAIN_ID=1
VITE_CHAIN_NAME=Ethereum Mainnet
VITE_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY

# 测试网配置示例
# VITE_CHAIN_ID=11155111
# VITE_CHAIN_NAME=Sepolia Testnet
# VITE_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
```

3. 重启开发服务器

> **提示**: 如果不配置环境变量，应用将使用默认设置，仍然可以正常运行。

## 📱 使用 MetaMask

1. **安装 MetaMask**
   - 访问 [metamask.io](https://metamask.io/)
   - 安装浏览器扩展
   - 创建或导入钱包

2. **连接钱包**
   - 点击应用中的"连接钱包"按钮
   - MetaMask 会弹出授权窗口
   - 点击"连接"

3. **切换网络**
   - 在应用中选择想要的网络
   - 或在 MetaMask 中手动切换

## 🎯 核心功能测试

### 连接钱包
```typescript
// 在任何组件中使用
import { useWeb3 } from '@/hooks'

function MyComponent() {
  const { address, connect, disconnect } = useWeb3()
  
  return (
    <button onClick={connect}>
      {address ? '已连接' : '连接钱包'}
    </button>
  )
}
```

### 读取合约数据
```typescript
import { useContract } from '@/hooks'

function MyComponent() {
  const { provider } = useWeb3()
  const { readContract } = useContract(provider)
  
  const handleRead = async () => {
    const result = await readContract({
      contractAddress: '0x...',
      abi: [...],
      method: 'balanceOf',
      params: [address]
    })
    console.log(result)
  }
}
```

### 查询代币余额
```typescript
import { useTokenBalance } from '@/hooks/useTokenBalance'

function MyComponent() {
  const { provider, address } = useWeb3()
  const tokenInfo = useTokenBalance(
    provider,
    '0x...', // 代币合约地址
    address
  )
  
  return <div>{tokenInfo.balance} {tokenInfo.symbol}</div>
}
```

## 📚 项目结构速览

```
src/
├── components/      # UI 组件
│   ├── WalletConnect/
│   └── NetworkSwitcher/
├── hooks/          # 自定义 Hooks
│   ├── useWeb3.ts
│   └── useContract.ts
├── types/          # TypeScript 类型
├── config/         # 配置文件
├── utils/          # 工具函数
└── styles/         # 全局样式
```

## 🛠️ 常用命令

```bash
# 开发
npm run dev          # 启动开发服务器

# 构建
npm run build        # 构建生产版本
npm run preview      # 预览生产版本

# 代码检查
npm run lint         # 运行 ESLint
```

## 🌐 支持的网络

开箱即用支持：
- ✅ Ethereum Mainnet
- ✅ Sepolia Testnet  
- ✅ Polygon Mainnet

添加更多网络请参考 `src/config/index.ts`

## 🐛 常见问题

### MetaMask 未安装
**问题**: 点击连接钱包提示"请安装 MetaMask"

**解决**: 
1. 访问 [metamask.io](https://metamask.io/)
2. 安装浏览器扩展
3. 刷新页面

### 无法连接钱包
**问题**: 点击连接没有反应

**解决**:
1. 确保 MetaMask 已解锁
2. 检查浏览器控制台是否有错误
3. 尝试刷新页面

### 网络不匹配
**问题**: 合约调用失败

**解决**:
1. 确认连接到正确的网络
2. 使用应用的网络切换功能
3. 或在 MetaMask 中手动切换

### 余额显示为 0
**问题**: 明明有余额但显示为 0

**解决**:
1. 检查是否在正确的网络
2. 等待几秒让数据加载
3. 尝试断开重连

## 📖 深入学习

- [完整文档](./README.md)
- [架构设计](./ARCHITECTURE.md)
- [贡献指南](./CONTRIBUTING.md)

## 💡 示例代码

查看 `src/App.tsx` 了解完整的使用示例。

## 🆘 获取帮助

遇到问题？

1. 查看 [README.md](./README.md)
2. 查看 Issues
3. 创建新的 Issue

## 🎉 下一步

现在你已经成功运行项目了！可以：

1. 浏览代码了解项目结构
2. 修改组件看看效果
3. 添加自己的功能
4. 部署到生产环境

祝你编码愉快！🚀

