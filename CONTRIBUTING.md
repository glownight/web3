# 贡献指南

感谢你考虑为这个项目做出贡献！

## 开发流程

### 1. Fork 项目

点击右上角的 "Fork" 按钮，将项目 fork 到你的 GitHub 账户。

### 2. 克隆仓库

```bash
git clone https://github.com/YOUR_USERNAME/web3-react-app.git
cd web3-react-app
```

### 3. 创建分支

```bash
git checkout -b feature/your-feature-name
```

分支命名规范：
- `feature/` - 新功能
- `fix/` - Bug 修复
- `docs/` - 文档更新
- `refactor/` - 代码重构
- `test/` - 测试相关

### 4. 安装依赖

```bash
npm install
```

### 5. 开发

启动开发服务器：

```bash
npm run dev
```

### 6. 代码规范

在提交代码前，请确保：

- 遵循 TypeScript 最佳实践
- 使用 ESLint 进行代码检查
- 保持代码格式一致
- 添加必要的注释
- 类型定义完整

运行 Lint 检查：

```bash
npm run lint
```

### 7. 提交代码

遵循约定式提交规范：

```bash
git commit -m "feat: 添加新功能"
git commit -m "fix: 修复 Bug"
git commit -m "docs: 更新文档"
```

提交类型：
- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具相关

### 8. 推送到远程

```bash
git push origin feature/your-feature-name
```

### 9. 创建 Pull Request

在 GitHub 上创建 Pull Request，描述你的更改。

## 代码规范

### TypeScript

- 优先使用接口（interface）定义对象类型
- 避免使用 `any` 类型
- 为所有函数参数和返回值添加类型
- 使用枚举（enum）管理常量

### React

- 使用函数式组件
- 优先使用 Hooks
- Props 使用接口定义
- 组件名使用 PascalCase
- 文件名与组件名保持一致

### 样式

- 使用 CSS Modules
- 使用 CSS 变量
- 保持样式的模块化
- 类名使用 camelCase

### 文件组织

```
Component/
├── Component.tsx           # 组件逻辑
├── Component.module.css    # 组件样式
└── Component.test.tsx      # 组件测试（可选）
```

## 项目架构

请阅读 [ARCHITECTURE.md](./ARCHITECTURE.md) 了解项目架构设计。

## 添加新组件

1. 在 `src/components/` 创建组件目录
2. 创建组件文件和样式文件
3. 在 `src/components/index.ts` 导出组件
4. 添加必要的类型定义
5. 更新文档

## 添加新 Hook

1. 在 `src/hooks/` 创建 Hook 文件
2. 实现 Hook 逻辑
3. 在 `src/hooks/index.ts` 导出
4. 添加类型定义
5. 添加使用示例

## 测试

虽然当前项目还没有测试，但我们鼓励为新功能添加测试。

```bash
# 运行测试（未来）
npm test
```

## 文档

- 所有公开的函数和组件都应该有注释
- 复杂的逻辑应该有详细的说明
- 更新 README.md 以反映新功能

## 问题和建议

如果你发现 Bug 或有功能建议：

1. 检查是否已有相关 Issue
2. 如果没有，创建新的 Issue
3. 清晰描述问题或建议
4. 提供复现步骤（如果是 Bug）

## 代码审查

所有 Pull Request 都需要经过代码审查。审查重点：

- 代码质量和可读性
- 是否遵循项目规范
- 是否有充分的类型定义
- 是否有潜在的 Bug
- 性能影响

## License

通过贡献代码，你同意你的贡献将在 MIT 许可证下发布。

## 联系方式

如有问题，请通过 Issue 或讨论区联系。

---

再次感谢你的贡献！🎉

