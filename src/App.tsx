/**
 * 应用主组件
 */

import {
  WalletConnect,
  NetworkSwitcher,
  TokenTransfer,
  AccountInfo,
  QuickActions,
  TransactionHistory,
  TokenBalanceQuery,
  BlockchainInfo,
  AddressExplorer,
} from "@/components";
import { config } from "@/config";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.app}>
      <main className={styles.main}>
        {/* 钱包连接 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔐 钱包连接</h2>
          <WalletConnect />
        </section>

        {/* 账户详情 */}
        <section className={styles.section}>
          <AccountInfo />
        </section>

        {/* 网络切换 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🌐 切换网络</h2>
          <NetworkSwitcher />
        </section>

        {/* 快捷操作 */}
        <section className={styles.section}>
          <QuickActions />
        </section>

        {/* 代币余额查询 */}
        <section className={styles.section}>
          <TokenBalanceQuery />
        </section>

        {/* 区块链信息 */}
        <section className={styles.section}>
          <BlockchainInfo />
        </section>

        {/* 地址浏览器 */}
        <section className={styles.section}>
          <AddressExplorer />
        </section>

        {/* 代币转账 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>💸 ERC20 代币转账</h2>
          <TokenTransfer />
        </section>

        {/* 交易历史（真实数据）*/}
        <section className={styles.section}>
          <TransactionHistory />
        </section>
      </main>
    </div>
  );
}

export default App;
