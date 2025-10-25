/**
 * 账户信息详细展示组件
 */

import { useEffect, useState } from "react";
import { useWeb3 } from "@/hooks";
import { formatAddress, formatBalance } from "@/utils";
import styles from "./AccountInfo.module.css";

export const AccountInfo: React.FC = () => {
  const { provider, address, balance, chainId, isConnected } = useWeb3();
  const [blockNumber, setBlockNumber] = useState<number | null>(null);
  const [gasPrice, setGasPrice] = useState<string | null>(null);

  useEffect(() => {
    if (!provider) return;

    const fetchData = async () => {
      try {
        const block = await provider.getBlockNumber();
        setBlockNumber(block);

        const feeData = await provider.getFeeData();
        if (feeData.gasPrice) {
          const gasPriceGwei = Number(feeData.gasPrice) / 1e9;
          setGasPrice(gasPriceGwei.toFixed(2));
        }
      } catch (error) {
        console.error("获取数据失败:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 15000); // 每15秒更新

    return () => clearInterval(interval);
  }, [provider]);

  if (!isConnected) {
    return (
      <div className={styles.container}>
        <p className={styles.placeholder}>连接钱包后查看详细信息</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>账户详情</h3>

      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardIcon}>👤</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>钱包地址</div>
            <div className={styles.cardValue}>{formatAddress(address)}</div>
            <div className={styles.cardFullValue}>{address}</div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>💰</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>ETH 余额</div>
            <div className={styles.cardValue}>{formatBalance(balance)} ETH</div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>🌐</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>网络 Chain ID</div>
            <div className={styles.cardValue}>{chainId}</div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>📦</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>当前区块高度</div>
            <div className={styles.cardValue}>
              {blockNumber ? blockNumber.toLocaleString() : "加载中..."}
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>⛽</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>Gas 价格</div>
            <div className={styles.cardValue}>
              {gasPrice ? `${gasPrice} Gwei` : "加载中..."}
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>✅</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>连接状态</div>
            <div className={styles.cardValue}>
              <span className={styles.statusOnline}>在线</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
