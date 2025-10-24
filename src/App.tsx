/**
 * 应用主组件
 */

import { WalletConnect, NetworkSwitcher } from "@/components";
import { config } from "@/config";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>{config.app.name}</h1>
        <p className={styles.subtitle}>
          基于 React + TypeScript 的 Web3 应用框架
        </p>
      </header>

      <main className={styles.main}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>钱包连接</h2>
          <WalletConnect />
        </section>

        <section className={styles.section}>
          <NetworkSwitcher />
        </section>

        <section className={styles.section}>
          <div className={styles.features}>
            <h2 className={styles.sectionTitle}>项目特性</h2>
            <ul className={styles.featureList}>
              <li>✅ 组件化设计 - 每个功能模块独立封装</li>
              <li>✅ Hook模式 - 逻辑与UI分离，便于测试和复用</li>
              <li>✅ 类型安全 - 完整的TypeScript支持</li>
              <li>✅ 样式分离 - CSS模块化，避免样式冲突</li>
              <li>✅ 配置集中 - 环境配置统一管理</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Version {config.app.version}</p>
      </footer>
    </div>
  );
}

export default App;
