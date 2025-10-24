# 安全政策

## 🔒 安全承诺

我们非常重视项目的安全性。本文档概述了安全最佳实践和漏洞报告流程。

## 🛡️ 安全特性

### 1. 私钥安全
- ✅ **不存储私钥**: 应用不存储、传输或访问用户私钥
- ✅ **钱包管理**: 所有签名操作通过 MetaMask 等钱包完成
- ✅ **用户控制**: 用户完全控制其资金和签名

### 2. 交易安全
- ✅ **交易确认**: 所有交易需要用户在钱包中确认
- ✅ **参数验证**: 交易参数在发送前进行验证
- ✅ **错误处理**: 完善的错误处理机制

### 3. 数据安全
- ✅ **HTTPS**: 生产环境必须使用 HTTPS
- ✅ **环境变量**: 敏感信息通过环境变量管理
- ✅ **无后端存储**: 不存储用户个人数据

### 4. 代码安全
- ✅ **TypeScript**: 类型安全减少运行时错误
- ✅ **依赖审计**: 定期审计依赖包
- ✅ **代码审查**: Pull Request 需要代码审查

## ⚠️ 安全注意事项

### 用户须知

1. **永远不要分享**:
   - ❌ 私钥
   - ❌ 助记词（种子短语）
   - ❌ Keystore 文件

2. **验证信息**:
   - ✅ 检查网站 URL
   - ✅ 验证 SSL 证书
   - ✅ 确认交易详情
   - ✅ 检查合约地址

3. **安全习惯**:
   - 使用硬件钱包存储大额资金
   - 定期备份助记词（离线保存）
   - 不在公共网络操作大额交易
   - 保持浏览器和钱包更新

### 开发者须知

1. **环境变量**:
   ```bash
   # ❌ 不要这样做
   const API_KEY = "abc123"  // 硬编码密钥
   
   # ✅ 应该这样做
   const API_KEY = import.meta.env.VITE_API_KEY
   ```

2. **Git 安全**:
   ```bash
   # 确保 .env 在 .gitignore 中
   .env
   .env.local
   .env.production
   ```

3. **依赖安全**:
   ```bash
   # 定期检查漏洞
   npm audit
   
   # 修复漏洞
   npm audit fix
   ```

4. **代码审查**:
   - 审查所有外部依赖
   - 检查合约地址和 ABI
   - 验证交易参数
   - 测试错误场景

## 🐛 漏洞报告

### 报告流程

如果你发现安全漏洞，请**不要**公开披露。请遵循以下流程：

1. **私下报告**:
   - 通过 GitHub Security Advisories
   - 或发送邮件至 [安全邮箱]

2. **提供信息**:
   - 漏洞类型和影响
   - 复现步骤
   - 受影响版本
   - 可能的修复方案
   - 你的联系方式

3. **等待响应**:
   - 我们会在 48 小时内确认收到
   - 在 7 天内评估漏洞
   - 与你协商披露时间表

### 响应时间表

| 严重程度 | 响应时间 | 修复时间 |
|---------|---------|---------|
| 🔴 严重 | 24小时 | 7天 |
| 🟠 高危 | 48小时 | 14天 |
| 🟡 中危 | 7天 | 30天 |
| 🟢 低危 | 14天 | 60天 |

## 🔍 安全检查清单

### 部署前检查

- [ ] 所有环境变量已正确配置
- [ ] 敏感信息未硬编码
- [ ] HTTPS 已启用
- [ ] 依赖包已审计
- [ ] 没有已知安全漏洞
- [ ] 错误信息不泄露敏感信息
- [ ] 输入验证已实现
- [ ] 合约地址已验证

### 开发时检查

- [ ] 使用最新稳定版依赖
- [ ] 定期运行 `npm audit`
- [ ] 代码已经过审查
- [ ] 测试覆盖关键功能
- [ ] 错误处理完善
- [ ] 日志不包含敏感信息

## 🛠️ 安全工具

### 推荐工具

1. **依赖扫描**:
   ```bash
   npm audit
   npm outdated
   ```

2. **代码检查**:
   ```bash
   npm run lint
   npx tsc --noEmit  # 类型检查
   ```

3. **Git 密钥扫描**:
   - [git-secrets](https://github.com/awslabs/git-secrets)
   - [truffleHog](https://github.com/trufflesecurity/truffleHog)

## 📋 已知限制

1. **前端应用**: 这是一个前端应用，所有代码都是公开的
2. **RPC 依赖**: 依赖第三方 RPC 节点的安全性
3. **钱包安全**: 依赖用户钱包（MetaMask）的安全性
4. **浏览器环境**: 受浏览器安全策略约束

## 🔐 最佳实践

### 智能合约交互

```typescript
// ✅ 好的做法：验证地址
import { isAddress } from 'ethers'

if (!isAddress(contractAddress)) {
  throw new Error('Invalid contract address')
}

// ✅ 好的做法：错误处理
try {
  const result = await contract.method()
} catch (error) {
  console.error('Contract call failed:', error)
  // 向用户显示友好的错误信息
}

// ✅ 好的做法：限制 Gas
const tx = await contract.method({
  gasLimit: 100000  // 设置合理的 Gas 限制
})
```

### 环境变量管理

```typescript
// ✅ 好的做法：提供默认值和验证
const config = {
  chainId: Number(import.meta.env.VITE_CHAIN_ID) || 1,
  rpcUrl: import.meta.env.VITE_RPC_URL || 'https://...'
}

// 验证必需的环境变量
if (!config.rpcUrl) {
  throw new Error('RPC_URL is required')
}
```

### 用户输入验证

```typescript
// ✅ 好的做法：验证所有用户输入
function validateAmount(amount: string): boolean {
  // 检查是否为数字
  if (isNaN(Number(amount))) return false
  
  // 检查是否为正数
  if (Number(amount) <= 0) return false
  
  // 检查精度
  const decimals = amount.split('.')[1]?.length || 0
  if (decimals > 18) return false
  
  return true
}
```

## 📞 联系方式

- **安全问题**: GitHub Security Advisories
- **一般问题**: GitHub Issues
- **紧急情况**: [安全邮箱]

## 📜 披露政策

我们遵循**负责任的披露**原则：

1. 私下报告漏洞
2. 协商修复时间
3. 发布修复补丁
4. 公开披露详情

我们承诺：
- 不对善意的安全研究者采取法律行动
- 及时响应和修复漏洞
- 在适当时候公开感谢报告者

## 🏆 致谢

感谢所有帮助改善项目安全性的研究者和贡献者。

---

**最后更新**: 2025-10-24  
**版本**: 1.0.0

如有任何安全疑问，请随时联系我们。

