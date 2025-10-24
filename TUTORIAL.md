# 入门教程

欢迎使用 Web3 React TypeScript 项目！本教程将带你从零开始构建你的第一个 Web3 应用。

## 📚 目录

1. [环境准备](#环境准备)
2. [第一次运行](#第一次运行)
3. [连接钱包](#连接钱包)
4. [读取区块链数据](#读取区块链数据)
5. [发送交易](#发送交易)
6. [创建自定义组件](#创建自定义组件)
7. [部署应用](#部署应用)

---

## 🚀 环境准备

### 步骤 1: 安装必要软件

1. **Node.js**
   ```bash
   # 检查是否已安装
   node --version  # 需要 >= 18.0.0
   
   # 如果未安装，访问 https://nodejs.org/
   ```

2. **Git**
   ```bash
   git --version
   ```

3. **代码编辑器**
   - 推荐: VS Code
   - 安装扩展: ESLint, Prettier, TypeScript

4. **MetaMask 钱包**
   - 访问 https://metamask.io/
   - 安装浏览器扩展
   - 创建新钱包或导入现有钱包

### 步骤 2: 克隆项目

```bash
# 克隆仓库
git clone <your-repo-url>
cd web3-react-app

# 安装依赖
npm install
```

### 步骤 3: 配置环境

```bash
# 复制环境变量文件
cp env.example .env

# 编辑 .env 文件（可选）
# 如果不配置，将使用默认值
```

---

## 🎮 第一次运行

### 启动开发服务器

```bash
npm run dev
```

浏览器会自动打开 `http://localhost:3000`

### 你会看到什么？

- 🎨 一个漂亮的渐变色标题
- 💼 钱包连接按钮
- 🌐 网络切换界面
- ✨ 项目特性列表

---

## 💰 连接钱包

### 步骤 1: 准备 MetaMask

1. 点击 MetaMask 扩展图标
2. 解锁钱包（输入密码）
3. 确保有一些测试币（稍后说明如何获取）

### 步骤 2: 连接到应用

1. 点击"连接钱包"按钮
2. MetaMask 会弹出授权窗口
3. 点击"下一步"，然后"连接"
4. 成功！你会看到：
   - ✅ 你的钱包地址
   - ✅ 账户余额
   - ✅ 当前网络 ID

### 代码解析

让我们看看这是如何实现的：

```typescript
// src/hooks/useWeb3.ts
export const useWeb3 = () => {
  // 管理钱包状态
  const [walletState, setWalletState] = useState<WalletState>({
    address: null,
    balance: null,
    // ...
  })

  // 连接钱包
  const connect = async () => {
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    })
    // 更新状态...
  }

  return { ...walletState, connect }
}
```

### 获取测试币

在测试网络上开发需要测试币：

**Sepolia 测试网**:
- 访问 https://sepoliafaucet.com/
- 或 https://faucet.quicknode.com/ethereum/sepolia

**使用方法**:
1. 切换 MetaMask 到 Sepolia 网络
2. 复制你的钱包地址
3. 粘贴到 faucet 网站
4. 等待几分钟接收测试币

---

## 📖 读取区块链数据

### 示例：查询 ERC20 代币余额

创建一个新文件 `src/components/TokenBalance.tsx`:

```typescript
import { useWeb3, useTokenBalance } from '@/hooks'
import { formatBalance } from '@/utils'

// USDC 合约地址（Ethereum Mainnet）
const USDC_ADDRESS = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'

export const TokenBalance = () => {
  const { provider, address } = useWeb3()
  
  const { balance, symbol, loading } = useTokenBalance(
    provider,
    USDC_ADDRESS,
    address
  )

  if (loading) return <div>加载中...</div>

  return (
    <div>
      <h3>代币余额</h3>
      <p>{formatBalance(balance)} {symbol}</p>
    </div>
  )
}
```

### 使用组件

在 `src/App.tsx` 中导入并使用：

```typescript
import { TokenBalance } from '@/components/TokenBalance'

function App() {
  return (
    // ...
    <TokenBalance />
    // ...
  )
}
```

---

## 💸 发送交易

### 示例：发送 ETH

创建一个转账组件：

```typescript
import { useState } from 'react'
import { useWeb3 } from '@/hooks'
import { parseEther } from '@/utils'

export const SendETH = () => {
  const { provider, address } = useWeb3()
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    if (!provider || !recipient || !amount) return

    setLoading(true)
    try {
      const signer = await provider.getSigner()
      
      const tx = await signer.sendTransaction({
        to: recipient,
        value: parseEther(amount)
      })

      console.log('交易哈希:', tx.hash)
      
      // 等待确认
      await tx.wait()
      alert('交易成功！')
    } catch (error) {
      console.error('交易失败:', error)
      alert('交易失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h3>发送 ETH</h3>
      <input
        type="text"
        placeholder="接收地址"
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
      />
      <input
        type="number"
        placeholder="金额"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleSend} disabled={loading}>
        {loading ? '发送中...' : '发送'}
      </button>
    </div>
  )
}
```

---

## 🎨 创建自定义组件

### 步骤 1: 创建组件结构

```bash
# 创建目录
mkdir src/components/MyComponent

# 创建文件
touch src/components/MyComponent/MyComponent.tsx
touch src/components/MyComponent/MyComponent.module.css
```

### 步骤 2: 编写组件

**MyComponent.tsx**:
```typescript
import { FC } from 'react'
import styles from './MyComponent.module.css'

interface MyComponentProps {
  title: string
  onAction?: () => void
}

export const MyComponent: FC<MyComponentProps> = ({ title, onAction }) => {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>{title}</h3>
      <button className={styles.button} onClick={onAction}>
        执行操作
      </button>
    </div>
  )
}
```

**MyComponent.module.css**:
```css
.container {
  padding: var(--spacing-lg);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
}

.title {
  font-size: var(--font-size-xl);
  color: var(--color-text);
}

.button {
  padding: var(--spacing-md);
  background: var(--color-primary);
  color: white;
  border-radius: var(--radius-md);
}
```

### 步骤 3: 导出组件

在 `src/components/index.ts` 中添加：

```typescript
export { MyComponent } from './MyComponent/MyComponent'
```

### 步骤 4: 使用组件

```typescript
import { MyComponent } from '@/components'

function App() {
  return (
    <MyComponent 
      title="我的组件" 
      onAction={() => console.log('执行了！')}
    />
  )
}
```

---

## 🚀 部署应用

### 方式 1: Vercel（推荐）

1. **准备代码**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **部署到 Vercel**
   - 访问 https://vercel.com
   - 导入你的 GitHub 仓库
   - 配置环境变量
   - 点击 Deploy

3. **配置环境变量**
   在 Vercel 项目设置中添加：
   ```
   VITE_CHAIN_ID=1
   VITE_CHAIN_NAME=Ethereum Mainnet
   VITE_RPC_URL=your_production_rpc_url
   ```

### 方式 2: 手动部署

1. **构建项目**
   ```bash
   npm run build
   ```

2. **测试构建**
   ```bash
   npm run preview
   ```

3. **部署 dist/ 目录**
   - 上传到任何静态托管服务
   - 如 Netlify, GitHub Pages, AWS S3 等

---

## 🎓 进阶学习

### 下一步学习什么？

1. **智能合约交互**
   - 学习如何调用合约方法
   - 理解 ABI 和合约地址
   - 查看 `src/examples/ContractExample.tsx`

2. **自定义 Hooks**
   - 创建可复用的逻辑
   - 参考 `src/hooks/` 目录

3. **状态管理**
   - 使用 Context API
   - 或集成 Zustand/Redux

4. **测试**
   - 编写单元测试
   - E2E 测试

### 推荐资源

- 📚 [Ethereum 官方文档](https://ethereum.org/developers)
- 📘 [ethers.js 文档](https://docs.ethers.org/)
- 🎥 [Web3 University](https://www.web3.university/)
- 💬 [Ethereum Stack Exchange](https://ethereum.stackexchange.com/)

---

## ❓ 遇到问题？

1. 查看 [FAQ.md](./FAQ.md)
2. 查看 [ARCHITECTURE.md](./ARCHITECTURE.md)
3. 在 GitHub 创建 Issue

---

## 🎉 恭喜！

你已经完成了入门教程！现在你可以：
- ✅ 连接 Web3 钱包
- ✅ 读取区块链数据
- ✅ 发送交易
- ✅ 创建自定义组件
- ✅ 部署应用

继续探索，构建更酷的 Web3 应用吧！🚀

