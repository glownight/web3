# 架构设计文档

## 概述

本项目采用现代化的 Web3 应用架构，遵循关注点分离、模块化和可维护性原则。

## 核心架构原则

### 1. 组件化设计

每个功能模块独立封装为独立组件，确保：
- **单一职责**：每个组件只负责一个特定功能
- **可复用性**：组件可在不同场景中复用
- **可测试性**：组件独立测试更容易

示例结构：
```
components/
├── WalletConnect/
│   ├── WalletConnect.tsx        # 组件逻辑
│   └── WalletConnect.module.css # 组件样式
└── NetworkSwitcher/
    ├── NetworkSwitcher.tsx
    └── NetworkSwitcher.module.css
```

### 2. Hook 模式

逻辑与 UI 分离，使用自定义 Hooks 封装业务逻辑：

**优势：**
- 逻辑复用：同一 Hook 可在多个组件中使用
- 易于测试：逻辑层可独立测试
- 代码组织：相关逻辑集中管理

**核心 Hooks：**

#### useWeb3
负责 Web3 连接和钱包管理：
- 钱包连接/断开
- 账户信息获取
- 网络切换
- 事件监听

#### useContract
负责智能合约交互：
- 读取合约数据
- 写入合约数据
- 交易状态管理

### 3. 类型安全

完整的 TypeScript 类型定义：

**类型层次：**
```
types/
├── web3.ts          # Web3 相关类型
│   ├── WalletState
│   ├── NetworkInfo
│   ├── Transaction
│   └── Web3Error
└── index.ts         # 通用类型
    ├── BaseComponentProps
    ├── Status
    └── AsyncState
```

**类型安全带来的好处：**
- 编译时错误检查
- 更好的 IDE 支持
- 自动补全和重构
- 减少运行时错误

### 4. 样式分离

采用 CSS Modules 避免样式冲突：

**设计系统：**
- **CSS 变量**：统一的设计令牌
- **模块化**：每个组件独立样式文件
- **暗色模式**：支持系统主题切换

**CSS 变量示例：**
```css
:root {
  /* 颜色 */
  --color-primary: #3b82f6;
  --color-success: #10b981;
  
  /* 间距 */
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  
  /* 圆角 */
  --radius-md: 0.5rem;
  
  /* 阴影 */
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

### 5. 配置集中

所有环境配置统一管理：

**配置结构：**
```typescript
config/
└── index.ts
    ├── chain          # 区块链配置
    ├── contracts      # 合约地址
    ├── api            # API 密钥
    └── app            # 应用设置
```

**优势：**
- 集中管理：所有配置在一处
- 类型安全：配置项有完整类型
- 环境隔离：开发/生产环境分离
- 易于维护：修改配置无需遍历代码

## 数据流

```
用户操作
    ↓
组件 (UI Layer)
    ↓
Hook (Logic Layer)
    ↓
Web3 Provider / Ethers.js
    ↓
区块链网络
```

## 文件组织原则

### 按功能分组
```
src/
├── components/     # UI 组件
├── hooks/         # 业务逻辑
├── types/         # 类型定义
├── config/        # 配置
├── utils/         # 工具函数
└── styles/        # 全局样式
```

### 命名规范

- **组件**：PascalCase (WalletConnect)
- **Hooks**：camelCase with use prefix (useWeb3)
- **类型**：PascalCase (WalletState)
- **工具函数**：camelCase (formatAddress)
- **常量**：UPPER_SNAKE_CASE (SUPPORTED_CHAINS)

## 状态管理

### 本地状态
使用 React Hooks (`useState`, `useEffect`) 管理组件本地状态

### 共享状态
- Web3 状态通过 `useWeb3` Hook 共享
- 避免 prop drilling，使用自定义 Hooks

### 异步状态
统一的异步状态类型：
```typescript
interface AsyncState<T> {
  data: T | null
  status: 'idle' | 'loading' | 'success' | 'error'
  error: Error | null
}
```

## 错误处理

### 分层错误处理

1. **Hook 层**：捕获和分类错误
2. **组件层**：显示错误信息
3. **工具层**：提供错误类型

### 自定义错误类型
```typescript
enum Web3ErrorType {
  USER_REJECTED,
  NETWORK_ERROR,
  INSUFFICIENT_FUNDS,
  UNSUPPORTED_CHAIN,
  NO_PROVIDER,
  UNKNOWN
}
```

## 性能优化

### 代码分割
- 组件懒加载
- 路由级别分割

### 记忆化
- `useMemo`：计算结果缓存
- `useCallback`：函数引用稳定

### 优化渲染
- React.memo：避免不必要的重渲染
- 合理的组件拆分

## 扩展性

### 添加新组件
1. 创建组件目录
2. 实现组件和样式
3. 导出组件

### 添加新 Hook
1. 创建 Hook 文件
2. 实现业务逻辑
3. 导出 Hook

### 添加新网络
在 `config/index.ts` 中添加网络配置：
```typescript
export const SUPPORTED_CHAINS = {
  NEW_CHAIN: {
    chainId: xxx,
    name: 'New Chain',
    // ...
  }
}
```

## 最佳实践

1. **单一职责**：每个文件/函数只做一件事
2. **DRY 原则**：不重复代码
3. **明确依赖**：显式导入，避免全局变量
4. **类型优先**：优先定义类型
5. **错误处理**：总是处理错误情况
6. **代码审查**：保持代码质量

## 开发流程

1. **需求分析** → 确定功能需求
2. **类型定义** → 定义 TypeScript 类型
3. **Hook 开发** → 实现业务逻辑
4. **组件开发** → 实现 UI 层
5. **样式美化** → 应用样式
6. **测试验证** → 功能测试
7. **代码审查** → 确保质量

## 未来改进方向

- [ ] 添加单元测试
- [ ] 添加 E2E 测试
- [ ] 实现状态持久化
- [ ] 添加多语言支持
- [ ] 性能监控
- [ ] 错误追踪

