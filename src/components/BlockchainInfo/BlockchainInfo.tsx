/**
 * 区块链信息查询组件
 */

import { useEffect, useState } from "react";
import { useWeb3 } from "@/hooks";
import { formatTimestamp } from "@/utils";
import styles from "./BlockchainInfo.module.css";

interface BlockInfo {
  number: number;
  timestamp: number;
  transactions: number;
  gasUsed: string;
  gasLimit: string;
  baseFeePerGas: string;
}

export const BlockchainInfo: React.FC = () => {
  const { provider, chainId } = useWeb3();
  const [blockInfo, setBlockInfo] = useState<BlockInfo | null>(null);
  const [transactionCount, setTransactionCount] = useState<number>(0);
  const [networkName, setNetworkName] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!provider) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        // 获取最新区块
        const blockNumber = await provider.getBlockNumber();
        const block = await provider.getBlock(blockNumber);

        if (block) {
          setBlockInfo({
            number: block.number,
            timestamp: block.timestamp,
            transactions: block.transactions.length,
            gasUsed: block.gasUsed.toString(),
            gasLimit: block.gasLimit.toString(),
            baseFeePerGas: block.baseFeePerGas?.toString() || "0",
          });

          // 获取网络总交易数
          const txCount = await provider.getTransactionCount(
            "0x0000000000000000000000000000000000000000"
          );
          setTransactionCount(txCount);
        }

        // 获取网络名称
        const network = await provider.getNetwork();
        setNetworkName(network.name);
      } catch (error) {
        console.error("获取区块链信息失败:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 15000); // 每15秒更新

    return () => clearInterval(interval);
  }, [provider]);

  if (!provider) {
    return (
      <div className={styles.container}>
        <p className={styles.placeholder}>连接钱包后查看区块链信息</p>
      </div>
    );
  }

  if (loading && !blockInfo) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>区块链实时信息</h3>

      <div className={styles.grid}>
        {/* 网络信息 */}
        <div className={styles.card}>
          <div className={styles.cardIcon}>🌐</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>网络名称</div>
            <div className={styles.cardValue}>{networkName || "Unknown"}</div>
            <div className={styles.cardSubValue}>Chain ID: {chainId}</div>
          </div>
        </div>

        {/* 最新区块 */}
        <div className={styles.card}>
          <div className={styles.cardIcon}>📦</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>最新区块</div>
            <div className={styles.cardValue}>
              #{blockInfo?.number.toLocaleString()}
            </div>
            <div className={styles.cardSubValue}>
              {blockInfo ? formatTimestamp(blockInfo.timestamp) : "加载中..."}
            </div>
          </div>
        </div>

        {/* 区块交易数 */}
        <div className={styles.card}>
          <div className={styles.cardIcon}>📝</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>区块交易数</div>
            <div className={styles.cardValue}>{blockInfo?.transactions || 0}</div>
            <div className={styles.cardSubValue}>笔交易</div>
          </div>
        </div>

        {/* Gas 使用率 */}
        <div className={styles.card}>
          <div className={styles.cardIcon}>⛽</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>Gas 使用率</div>
            <div className={styles.cardValue}>
              {blockInfo
                ? (
                    (Number(blockInfo.gasUsed) / Number(blockInfo.gasLimit)) *
                    100
                  ).toFixed(2)
                : "0"}
              %
            </div>
            <div className={styles.cardSubValue}>
              {blockInfo ? (Number(blockInfo.gasUsed) / 1e6).toFixed(2) : "0"}M /{" "}
              {blockInfo ? (Number(blockInfo.gasLimit) / 1e6).toFixed(2) : "0"}M
            </div>
          </div>
        </div>

        {/* Base Fee */}
        <div className={styles.card}>
          <div className={styles.cardIcon}>💸</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>Base Fee</div>
            <div className={styles.cardValue}>
              {blockInfo ? (Number(blockInfo.baseFeePerGas) / 1e9).toFixed(2) : "0"}
            </div>
            <div className={styles.cardSubValue}>Gwei</div>
          </div>
        </div>

        {/* 区块大小限制 */}
        <div className={styles.card}>
          <div className={styles.cardIcon}>📏</div>
          <div className={styles.cardContent}>
            <div className={styles.cardLabel}>Gas 限制</div>
            <div className={styles.cardValue}>
              {blockInfo ? (Number(blockInfo.gasLimit) / 1e6).toFixed(2) : "0"}
            </div>
            <div className={styles.cardSubValue}>Million Gas</div>
          </div>
        </div>
      </div>

      <div className={styles.refreshInfo}>
        <span className={styles.refreshIcon}>🔄</span>
        <span className={styles.refreshText}>数据每 15 秒自动更新</span>
      </div>
    </div>
  );
};
