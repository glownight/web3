/**
 * 网络切换组件
 * 允许用户在不同区块链网络之间切换
 */

import { useState } from "react";
import { useWeb3 } from "@/hooks";
import { SUPPORTED_CHAINS } from "@/config";
import styles from "./NetworkSwitcher.module.css";

export const NetworkSwitcher: React.FC = () => {
  const { chainId, switchChain, isConnected } = useWeb3();
  const [error, setError] = useState<string | null>(null);

  const handleSwitch = async (targetChainId: number) => {
    try {
      setError(null);
      await switchChain(targetChainId);
    } catch (err: any) {
      setError(err.message || "切换网络失败");
    }
  };

  if (!isConnected) {
    return (
      <div className={styles.container}>
        <p className={styles.title}>请先连接钱包</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>切换网络</h3>
      <div className={styles.networkList}>
        {Object.values(SUPPORTED_CHAINS).map((chain) => (
          <button
            key={chain.chainId}
            className={`${styles.networkButton} ${
              chainId === chain.chainId ? styles.active : ""
            }`}
            onClick={() => handleSwitch(chain.chainId)}
          >
            <div className={styles.networkInfo}>
              <div className={styles.networkName}>{chain.name}</div>
              <div className={styles.networkDetails}>
                Chain ID: {chain.chainId} • {chain.symbol}
              </div>
            </div>
            {chainId === chain.chainId && (
              <span className={styles.badge}>当前网络</span>
            )}
          </button>
        ))}
      </div>
      {error && <div className={styles.error}>{error}</div>}
    </div>
  );
};
