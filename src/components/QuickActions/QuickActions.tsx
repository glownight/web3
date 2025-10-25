/**
 * 快捷操作组件
 */

import { useState } from "react";
import { useWeb3 } from "@/hooks";
import { parseEther } from "@/utils";
import styles from "./QuickActions.module.css";

export const QuickActions: React.FC = () => {
  const { provider, address } = useWeb3();
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSendETH = async () => {
    if (!provider || !recipient || !amount) {
      setMessage("❌ 请填写完整信息");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const signer = await provider.getSigner();
      const tx = await signer.sendTransaction({
        to: recipient,
        value: parseEther(amount),
      });

      setMessage("⏳ 交易已发送，等待确认...");
      await tx.wait();
      setMessage("✅ 转账成功！");
      setRecipient("");
      setAmount("");
    } catch (error: any) {
      setMessage("❌ " + (error.message || "转账失败"));
    } finally {
      setLoading(false);
    }
  };

  const handleCheckBalance = async () => {
    if (!provider || !recipient) {
      setMessage("❌ 请输入地址");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const balance = await provider.getBalance(recipient);
      const ethBalance = Number(balance) / 1e18;
      setMessage(`💰 该地址余额: ${ethBalance.toFixed(4)} ETH`);
    } catch (error: any) {
      setMessage("❌ 查询失败");
    } finally {
      setLoading(false);
    }
  };

  if (!address) {
    return (
      <div className={styles.container}>
        <p className={styles.placeholder}>连接钱包后使用快捷操作</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>快捷操作</h3>

      <div className={styles.actions}>
        {/* 发送 ETH */}
        <div className={styles.actionCard}>
          <div className={styles.actionHeader}>
            <span className={styles.actionIcon}>💸</span>
            <h4 className={styles.actionTitle}>发送 ETH</h4>
          </div>
          <div className={styles.actionBody}>
            <input
              type="text"
              className={styles.input}
              placeholder="接收地址 0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />
            <input
              type="number"
              className={styles.input}
              placeholder="金额 (ETH)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.001"
            />
            <button
              className={styles.button}
              onClick={handleSendETH}
              disabled={loading}
            >
              {loading ? "处理中..." : "发送"}
            </button>
          </div>
        </div>

        {/* 查询余额 */}
        <div className={styles.actionCard}>
          <div className={styles.actionHeader}>
            <span className={styles.actionIcon}>🔍</span>
            <h4 className={styles.actionTitle}>查询地址余额</h4>
          </div>
          <div className={styles.actionBody}>
            <input
              type="text"
              className={styles.input}
              placeholder="要查询的地址 0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />
            <button
              className={styles.button}
              onClick={handleCheckBalance}
              disabled={loading}
            >
              {loading ? "查询中..." : "查询"}
            </button>
          </div>
        </div>

        {/* 区块浏览器 */}
        <div className={styles.actionCard}>
          <div className={styles.actionHeader}>
            <span className={styles.actionIcon}>🔗</span>
            <h4 className={styles.actionTitle}>区块浏览器</h4>
          </div>
          <div className={styles.actionBody}>
            <button
              className={styles.linkButton}
              onClick={() =>
                window.open(`https://etherscan.io/address/${address}`, "_blank")
              }
            >
              在 Etherscan 查看
            </button>
          </div>
        </div>
      </div>

      {message && (
        <div
          className={
            message.includes("✅")
              ? styles.messageSuccess
              : message.includes("❌")
              ? styles.messageError
              : styles.messageInfo
          }
        >
          {message}
        </div>
      )}
    </div>
  );
};
