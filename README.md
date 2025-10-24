# Web3 React TypeScript 项目

一个采用现代化架构的 Web3 应用开发框架，基于 React + TypeScript + ethers.js 构建。

## 🎯 项目特性

### 架构设计

- **组件化设计**: 每个功能模块独立封装，提高代码可维护性
- **Hook模式**: 逻辑与UI分离，便于测试和复用
- **类型安全**: 完整的TypeScript支持，减少运行时错误
- **样式分离**: CSS模块化，避免样式冲突
- **配置集中**: 环境配置统一管理

### 技术栈

- ⚛️ **React 18** - UI框架
- 📘 **TypeScript** - 类型安全
- ⚡ **Vite** - 快速构建工具
- 🔗 **ethers.js 6** - 以太坊交互库
- 🎨 **CSS Modules** - 样式模块化

## 📁 项目结构

```
web3/
├── src/
│   ├── components/          # 组件目录
│   │   ├── WalletConnect/   # 钱包连接组件
│   │   └── NetworkSwitcher/ # 网络切换组件
│   ├── hooks/               # 自定义Hooks
│   │   ├── useWeb3.ts       # Web3核心Hook
│   │   └── useContract.ts   # 合约交互Hook
│   ├── types/               # TypeScript类型定义
│   │   ├── web3.ts          # Web3相关类型
│   │   └── index.ts         # 类型导出
│   ├── config/              # 配置文件
│   │   └── index.ts         # 应用配置
│   ├── utils/               # 工具函数
│   │   └── format.ts        # 格式化工具
│   ├── styles/              # 全局样式
│   │   └── globals.css      # 全局CSS
│   ├── App.tsx              # 主应用组件
│   └── main.tsx             # 应用入口
├── public/                  # 静态资源
├── index.html               # HTML模板
├── package.json             # 依赖配置
├── tsconfig.json            # TypeScript配置
├── vite.config.ts           # Vite配置
└── .env.example             # 环境变量示例
```

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 文件为 `.env`：

```bash
cp .env.example .env
```

编辑 `.env` 文件，填入你的配置：

```env
VITE_CHAIN_ID=1
VITE_CHAIN_NAME=Ethereum Mainnet
VITE_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY
VITE_CONTRACT_ADDRESS=0x...
```

### 3. 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:3000` 启动。

### 4. 构建生产版本

```bash
npm run build
```

## 📚 核心功能

### 1. 钱包连接 (WalletConnect)

```typescript
import { WalletConnect } from '@/components'

function App() {
  return <WalletConnect />
}
```

功能：
- 连接 MetaMask 钱包
- 显示账户地址和余额
- 自动重连
- 账户切换监听

### 2. 网络切换 (NetworkSwitcher)

```typescript
import { NetworkSwitcher } from '@/components'

function App() {
  return <NetworkSwitcher />
}
```

功能：
- 支持多个区块链网络
- 一键切换网络
- 显示当前网络状态

### 3. Web3 Hook (useWeb3)

```typescript
import { useWeb3 } from '@/hooks'

function MyComponent() {
  const { address, balance, connect, disconnect } = useWeb3()
  
  return (
    <div>
      <p>地址: {address}</p>
      <p>余额: {balance}</p>
      <button onClick={connect}>连接</button>
    </div>
  )
}
```

### 4. 合约交互 Hook (useContract)

```typescript
import { useContract } from '@/hooks'

function MyComponent() {
  const { provider } = useWeb3()
  const { readContract, writeContract } = useContract(provider)
  
  const handleRead = async () => {
    const result = await readContract({
      contractAddress: '0x...',
      abi: [...],
      method: 'balanceOf',
      params: [address]
    })
  }
  
  return <button onClick={handleRead}>读取数据</button>
}
```

## 🛠️ 工具函数

### 格式化工具

```typescript
import { formatAddress, formatBalance, formatNumber } from '@/utils'

// 格式化地址
formatAddress('0x1234...5678') // '0x1234...5678'

// 格式化余额
formatBalance('1000000000000000000') // '1.0000 ETH'

// 格式化数字
formatNumber(1234567) // '1,234,567'
```

## 📝 类型定义

项目包含完整的 TypeScript 类型定义：

```typescript
// 钱包状态
interface WalletState {
  address: string | null
  chainId: number | null
  balance: string | null
  isConnecting: boolean
  isConnected: boolean
  error: Error | null
}

// 网络信息
interface NetworkInfo {
  chainId: number
  name: string
  symbol: string
  rpcUrl: string
  blockExplorer: string
}
```

## 🎨 样式系统

使用 CSS Modules 和 CSS 变量：

```css
/* 使用预定义的设计令牌 */
.button {
  padding: var(--spacing-md);
  background: var(--color-primary);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}
```

## 🔧 配置管理

集中化配置管理：

```typescript
import { config, SUPPORTED_CHAINS } from '@/config'

// 使用配置
console.log(config.chain.id)
console.log(config.app.name)

// 使用网络配置
const mainnet = SUPPORTED_CHAINS.MAINNET
```

## 📦 添加新组件

1. 在 `src/components/` 创建组件目录
2. 创建组件文件和样式文件
3. 在 `src/components/index.ts` 导出

```typescript
// src/components/MyComponent/MyComponent.tsx
import styles from './MyComponent.module.css'

export const MyComponent: React.FC = () => {
  return <div className={styles.container}>My Component</div>
}

// src/components/index.ts
export { MyComponent } from './MyComponent/MyComponent'
```

## 🔌 添加新 Hook

1. 在 `src/hooks/` 创建 Hook 文件
2. 在 `src/hooks/index.ts` 导出

```typescript
// src/hooks/useMyHook.ts
export const useMyHook = () => {
  // Hook逻辑
  return { /* ... */ }
}

// src/hooks/index.ts
export { useMyHook } from './useMyHook'
```

## 🌐 支持的网络

- Ethereum Mainnet (Chain ID: 1)
- Sepolia Testnet (Chain ID: 11155111)
- Polygon Mainnet (Chain ID: 137)

可在 `src/config/index.ts` 中添加更多网络。

## 📄 License

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📮 联系方式

如有问题，请提交 Issue。

