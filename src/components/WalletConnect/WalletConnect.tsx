/**
 * 钱包连接组件
 * 负责显示钱包连接状态和提供连接/断开功能
 */

import { useWeb3 } from "@/hooks";
import { formatAddress, formatBalance } from "@/utils";
import styles from "./WalletConnect.module.css";

export const WalletConnect: React.FC = () => {
  const {
    address,
    balance,
    chainId,
    isConnecting,
    isConnected,
    error,
    connect,
    disconnect,
  } = useWeb3();

  if (!isConnected) {
    return (
      <div className={styles.container}>
        <button
          className={styles.button}
          onClick={connect}
          disabled={isConnecting}
        >
          {isConnecting ? (
            <>
              <span className={styles.loading}></span>
              <span style={{ marginLeft: "8px" }}>连接中...</span>
            </>
          ) : (
            "连接钱包"
          )}
        </button>
        {error && <div className={styles.error}>{error.message}</div>}
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.walletInfo}>
        <div className={styles.infoRow}>
          <span className={styles.label}>地址:</span>
          <span className={styles.value}>{formatAddress(address)}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.label}>余额:</span>
          <span className={styles.value}>{formatBalance(balance)} ETH</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.label}>网络 ID:</span>
          <span className={styles.value}>{chainId}</span>
        </div>
        <button className={styles.disconnectButton} onClick={disconnect}>
          断开连接
        </button>
      </div>
    </div>
  );
};
