# 常见问题解答 (FAQ)

## 📌 安装和配置

### Q: 需要什么版本的 Node.js？
**A:** 需要 Node.js 18 或更高版本。可以通过 `node --version` 检查当前版本。

### Q: 可以使用 yarn 或 pnpm 吗？
**A:** 可以！项目支持所有主流包管理器：
```bash
# npm
npm install

# yarn
yarn

# pnpm
pnpm install
```

### Q: 如何配置环境变量？
**A:** 复制 `env.example` 为 `.env` 并填入你的配置：
```bash
cp env.example .env
```

### Q: 环境变量不生效怎么办？
**A:** 
1. 确保文件名是 `.env` 而不是 `env`
2. 确保变量以 `VITE_` 开头
3. 重启开发服务器
4. 检查 `import.meta.env.VITE_XXX` 的使用

---

## 🔗 钱包连接

### Q: 提示"请安装 MetaMask"怎么办？
**A:** 
1. 访问 [metamask.io](https://metamask.io/)
2. 安装浏览器扩展
3. 创建或导入钱包
4. 刷新页面

### Q: 支持其他钱包吗（如 WalletConnect）？
**A:** 当前版本只支持 MetaMask。添加其他钱包支持需要：
1. 安装相应的库（如 `@web3modal/wagmi`）
2. 修改 `useWeb3` Hook
3. 添加钱包选择界面

### Q: 点击"连接钱包"没有反应？
**A:** 检查：
1. MetaMask 是否已安装
2. MetaMask 是否已解锁
3. 浏览器控制台是否有错误
4. 是否允许了网站权限

### Q: 账户切换后页面没更新？
**A:** 应用已经监听账户变化，会自动刷新。如果没有：
1. 检查浏览器控制台错误
2. 尝试手动刷新页面
3. 重新连接钱包

### Q: 余额显示不正确？
**A:** 
1. 确认连接到正确的网络
2. 等待几秒让区块链数据同步
3. 检查 RPC 节点是否正常
4. 尝试断开重连

---

## 🌐 网络问题

### Q: 支持哪些网络？
**A:** 默认支持：
- Ethereum Mainnet (Chain ID: 1)
- Sepolia Testnet (Chain ID: 11155111)
- Polygon Mainnet (Chain ID: 137)

### Q: 如何添加新网络？
**A:** 在 `src/config/index.ts` 中添加：
```typescript
export const SUPPORTED_CHAINS = {
  // ... 现有网络
  YOUR_CHAIN: {
    chainId: xxx,
    name: 'Your Chain',
    symbol: 'XXX',
    rpcUrl: 'https://...',
    blockExplorer: 'https://...',
  },
}
```

### Q: 切换网络失败？
**A:** 
1. 确保网络已在 MetaMask 中添加
2. 检查网络 ID 是否正确
3. 尝试在 MetaMask 中手动切换
4. 查看错误代码 4902（网络未添加）

### Q: RPC 请求超时？
**A:** 
1. 检查网络连接
2. 尝试更换 RPC 节点
3. 考虑使用 Alchemy 或 Infura
4. 检查 API 密钥是否有效

---

## 💼 合约交互

### Q: 合约调用失败？
**A:** 常见原因：
1. **网络不匹配** - 确保连接到合约部署的网络
2. **余额不足** - 检查 ETH 余额是否足够支付 Gas
3. **合约地址错误** - 验证合约地址
4. **ABI 不匹配** - 确保 ABI 与合约版本一致

### Q: 如何获取合约 ABI？
**A:** 
1. 从区块浏览器（Etherscan）复制
2. 从合约源代码编译
3. 使用标准 ABI（如 ERC20_ABI）

### Q: Gas 费用太高？
**A:** 
1. 等待网络拥堵缓解
2. 调整 Gas Price
3. 考虑使用 Layer 2
4. 在测试网测试

### Q: 交易一直 pending？
**A:** 
1. 检查 Gas Price 是否过低
2. 等待更多确认块
3. 在区块浏览器查看状态
4. 考虑加速或取消交易

### Q: 如何读取 ERC20 代币余额？
**A:** 使用 `useTokenBalance` Hook：
```typescript
const { balance, symbol } = useTokenBalance(
  provider,
  tokenAddress,
  walletAddress
);
```

---

## 🎨 开发相关

### Q: 如何修改样式？
**A:** 
1. **组件样式** - 修改对应的 `.module.css` 文件
2. **全局样式** - 修改 `src/styles/globals.css`
3. **设计变量** - 修改 CSS 变量（如 `--color-primary`）

### Q: 如何添加新组件？
**A:** 
```bash
# 1. 创建组件目录
mkdir src/components/MyComponent

# 2. 创建组件文件
# src/components/MyComponent/MyComponent.tsx
# src/components/MyComponent/MyComponent.module.css

# 3. 在 src/components/index.ts 导出
export { MyComponent } from './MyComponent/MyComponent'
```

### Q: TypeScript 类型错误？
**A:** 
1. 运行 `npm run build` 查看详细错误
2. 检查类型定义是否导入
3. 确保 `tsconfig.json` 配置正确
4. 重启 IDE/编辑器

### Q: ESLint 警告太多？
**A:** 
1. 运行 `npm run lint` 查看所有问题
2. 修改 `.eslintrc.cjs` 调整规则
3. 使用 `// eslint-disable-next-line` 忽略特定行
4. 保持代码规范一致

### Q: 热更新不工作？
**A:** 
1. 检查文件是否正确保存
2. 重启开发服务器
3. 清除浏览器缓存
4. 检查 Vite 配置

---

## 🚀 部署相关

### Q: 如何部署到生产环境？
**A:** 详见 [DEPLOYMENT.md](./DEPLOYMENT.md)。简要步骤：
```bash
npm run build    # 构建
npm run preview  # 预览
# 然后部署 dist/ 目录
```

### Q: 部署后无法连接钱包？
**A:** 
1. 确保使用 HTTPS
2. 检查环境变量是否正确设置
3. 查看浏览器控制台错误
4. 验证 RPC 节点可访问

### Q: 构建失败？
**A:** 
1. 删除 `node_modules` 重新安装
2. 检查 TypeScript 错误
3. 确保所有依赖版本兼容
4. 查看构建日志详细错误

### Q: 部署后页面空白？
**A:** 
1. 检查浏览器控制台错误
2. 确认 `base` 路径配置正确
3. 检查资源文件路径
4. 验证 HTML 文件是否正确生成

---

## 🔒 安全相关

### Q: 私钥会被保存吗？
**A:** 不会！应用不存储任何私钥，所有签名操作都通过 MetaMask 完成。

### Q: 如何保护 API 密钥？
**A:** 
1. 不要将 `.env` 文件提交到 Git
2. 在部署平台设置环境变量
3. 使用不同的密钥用于开发和生产
4. 定期轮换 API 密钥

### Q: 交易需要确认吗？
**A:** 是的，所有交易都需要在 MetaMask 中手动确认，应用无法自动发送交易。

### Q: 如何防止钓鱼攻击？
**A:** 
1. 验证网站 URL
2. 检查 SSL 证书
3. 确认交易详情
4. 不要分享助记词或私钥

---

## 📱 移动端

### Q: 支持移动端吗？
**A:** 支持响应式设计，但需要使用 MetaMask 移动应用或其他 Web3 浏览器。

### Q: 如何在手机上测试？
**A:** 
1. 使用 MetaMask 移动应用内置浏览器
2. 或使用 Trust Wallet 等 DApp 浏览器
3. 确保应用部署到可访问的 URL

---

## 🐛 调试技巧

### Q: 如何查看详细错误？
**A:** 
1. 打开浏览器开发者工具（F12）
2. 查看 Console 标签
3. 查看 Network 标签检查请求
4. 使用 React DevTools 检查组件状态

### Q: 如何调试智能合约调用？
**A:** 
```typescript
// 添加详细日志
try {
  console.log('Calling contract:', contractAddress)
  console.log('With params:', params)
  const result = await contract.method(...params)
  console.log('Result:', result)
} catch (error) {
  console.error('Error:', error)
  console.error('Error code:', error.code)
  console.error('Error message:', error.message)
}
```

### Q: 如何测试不同网络？
**A:** 
1. 在 MetaMask 中添加测试网络
2. 获取测试币（faucet）
3. 切换到测试网络
4. 部署测试合约

---

## 💡 最佳实践

### Q: 如何组织大型项目？
**A:** 
1. 按功能模块划分组件
2. 共享逻辑提取为 Hooks
3. 类型定义集中管理
4. 使用路径别名简化导入

### Q: 如何优化性能？
**A:** 
1. 使用 `React.memo` 避免重渲染
2. 使用 `useMemo` 和 `useCallback`
3. 代码分割和懒加载
4. 优化合约调用频率

### Q: 如何处理大量数据？
**A:** 
1. 使用分页加载
2. 实现虚拟滚动
3. 缓存请求结果
4. 使用 The Graph 等索引服务

---

## 📚 学习资源

### Q: 从哪里学习 Web3 开发？
**A:** 推荐资源：
- [Ethereum.org 文档](https://ethereum.org/developers)
- [ethers.js 文档](https://docs.ethers.org/)
- [Solidity 文档](https://docs.soliditylang.org/)
- [Web3 University](https://www.web3.university/)

### Q: 如何学习智能合约开发？
**A:** 
1. 学习 Solidity 语言
2. 了解 ERC 标准（ERC20, ERC721 等）
3. 使用 Hardhat 或 Foundry
4. 在测试网实践

---

## 🆘 获取帮助

### Q: 遇到问题怎么办？
**A:** 
1. 查看本 FAQ
2. 阅读项目文档
3. 搜索 GitHub Issues
4. 创建新 Issue 描述问题

### Q: 如何报告 Bug？
**A:** 在 GitHub 创建 Issue，包含：
1. 问题描述
2. 复现步骤
3. 预期行为
4. 实际行为
5. 环境信息（浏览器、Node.js 版本等）
6. 错误日志/截图

### Q: 如何提出功能建议？
**A:** 在 GitHub Discussions 中发起讨论，说明：
1. 功能描述
2. 使用场景
3. 预期效果
4. 可能的实现方案

---

## 🔄 更新和维护

### Q: 如何更新依赖？
**A:** 
```bash
# 检查可更新的包
npm outdated

# 更新所有依赖（谨慎）
npm update

# 更新特定包
npm update package-name
```

### Q: 如何迁移到新版本？
**A:** 
1. 查看 [CHANGELOG.md](./CHANGELOG.md)
2. 阅读破坏性更改说明
3. 更新代码
4. 测试所有功能

---

还有其他问题？欢迎在 GitHub Issues 中提问！

