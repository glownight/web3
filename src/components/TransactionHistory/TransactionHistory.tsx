/**
 * 交易历史组件 - 显示真实交易记录
 */

import { useState } from "react";
import { useWeb3, useTransactionHistory } from "@/hooks";
import { Transaction } from "@/types";
import { formatAddress, formatTimestamp, formatBalance } from "@/utils";
import styles from "./TransactionHistory.module.css";

interface TransactionHistoryProps {
  // 可选：传入外部交易数据
  transactions?: Transaction[];
}

export const TransactionHistory: React.FC<TransactionHistoryProps> = ({
  transactions: externalTransactions,
}) => {
  const { provider, address } = useWeb3();
  const {
    transactions: realTransactions,
    loading,
    refetch,
  } = useTransactionHistory(provider, address);

  const [filter, setFilter] = useState<"all" | "pending" | "confirmed" | "failed">(
    "all"
  );

  // 使用真实交易数据，如果没有则使用外部传入的
  const transactions = externalTransactions || realTransactions;

  const filteredTransactions =
    filter === "all" ? transactions : transactions.filter((tx) => tx.status === filter);

  const getStatusColor = (status: Transaction["status"]) => {
    switch (status) {
      case "confirmed":
        return styles.statusConfirmed;
      case "pending":
        return styles.statusPending;
      case "failed":
        return styles.statusFailed;
      default:
        return "";
    }
  };

  if (!address) {
    return (
      <div className={styles.container}>
        <h3 className={styles.title}>交易历史</h3>
        <div className={styles.empty}>请先连接钱包查看交易历史</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>交易历史（真实数据）</h3>
          <button className={styles.refreshButton} onClick={refetch} disabled={loading}>
            {loading ? "🔄 加载中..." : "🔄 刷新"}
          </button>
        </div>
        <div className={styles.filters}>
          <button
            className={filter === "all" ? styles.filterActive : styles.filter}
            onClick={() => setFilter("all")}
          >
            全部
          </button>
          <button
            className={filter === "pending" ? styles.filterActive : styles.filter}
            onClick={() => setFilter("pending")}
          >
            待确认
          </button>
          <button
            className={filter === "confirmed" ? styles.filterActive : styles.filter}
            onClick={() => setFilter("confirmed")}
          >
            已确认
          </button>
          <button
            className={filter === "failed" ? styles.filterActive : styles.filter}
            onClick={() => setFilter("failed")}
          >
            失败
          </button>
        </div>
      </div>

      {loading && filteredTransactions.length === 0 ? (
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>正在查询区块链交易记录...</p>
          <p className={styles.loadingHint}>这可能需要一些时间</p>
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className={styles.empty}>
          暂无交易记录
          <p className={styles.emptyHint}>最近 1000 个区块内没有找到相关交易</p>
        </div>
      ) : (
        <div className={styles.list}>
          {filteredTransactions.map((tx) => (
            <div key={tx.hash} className={styles.transaction}>
              <div className={styles.txInfo}>
                <div className={styles.txHash}>
                  <span className={styles.label}>交易哈希:</span>
                  <span className={styles.value}>{formatAddress(tx.hash)}</span>
                </div>
                <div className={styles.txDetails}>
                  <span>{formatAddress(tx.from)}</span>
                  <span className={styles.arrow}>→</span>
                  <span>{formatAddress(tx.to)}</span>
                </div>
                <div className={styles.txTime}>{formatTimestamp(tx.timestamp)}</div>
              </div>
              <div className={styles.txMeta}>
                <span className={styles.txValue}>{formatBalance(tx.value)} ETH</span>
                <span className={`${styles.status} ${getStatusColor(tx.status)}`}>
                  {tx.status === "confirmed" && "已确认"}
                  {tx.status === "pending" && "待确认"}
                  {tx.status === "failed" && "失败"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
