/**
 * 交易历史组件示例
 * 展示如何显示交易记录
 */

import { useState } from "react";
import { Transaction } from "@/types";
import { formatAddress, formatTimestamp } from "@/utils";
import styles from "./TransactionHistory.module.css";

interface TransactionHistoryProps {
  transactions: Transaction[];
}

export const TransactionHistory: React.FC<TransactionHistoryProps> = ({
  transactions,
}) => {
  const [filter, setFilter] = useState<"all" | "pending" | "confirmed" | "failed">(
    "all"
  );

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

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>交易历史</h3>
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

      {filteredTransactions.length === 0 ? (
        <div className={styles.empty}>暂无交易记录</div>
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
                <span className={styles.txValue}>{tx.value} ETH</span>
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
