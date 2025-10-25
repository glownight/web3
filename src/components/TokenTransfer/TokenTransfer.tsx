/**
 * ERC20 代币转账组件
 */

import { useState } from "react";
import { useWeb3, useContract } from "@/hooks";
import { ERC20_ABI, isValidAddress, parseEther } from "@/utils";
import styles from "./TokenTransfer.module.css";

export const TokenTransfer: React.FC = () => {
  const { provider, address } = useWeb3();
  const { writeContract, status } = useContract(provider);

  const [tokenAddress, setTokenAddress] = useState("");
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const handleTransfer = async () => {
    setError("");

    // 验证输入
    if (!isValidAddress(tokenAddress)) {
      setError("无效的代币合约地址");
      return;
    }

    if (!isValidAddress(recipient)) {
      setError("无效的接收地址");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setError("请输入有效的转账金额");
      return;
    }

    try {
      // 调用代币合约的 transfer 方法
      const receipt = await writeContract({
        contractAddress: tokenAddress,
        abi: ERC20_ABI,
        method: "transfer",
        params: [recipient, parseEther(amount)],
      });

      alert("转账成功！交易哈希: " + receipt.hash);

      // 清空表单
      setRecipient("");
      setAmount("");
    } catch (err: any) {
      setError(err.message || "转账失败");
    }
  };

  if (!address) {
    return (
      <div className={styles.container}>
        <p className={styles.warning}>请先连接钱包</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>ERC20 代币转账</h3>

      <div className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label}>代币合约地址</label>
          <input
            type="text"
            className={styles.input}
            placeholder="0x..."
            value={tokenAddress}
            onChange={(e) => setTokenAddress(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>接收地址</label>
          <input
            type="text"
            className={styles.input}
            placeholder="0x..."
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>转账金额</label>
          <input
            type="number"
            className={styles.input}
            placeholder="0.0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <button
          className={styles.button}
          onClick={handleTransfer}
          disabled={status === "loading"}
        >
          {status === "loading" ? "转账中..." : "发送转账"}
        </button>
      </div>

      <div className={styles.info}>
        <p className={styles.infoText}>
          💡 提示：请确保你有足够的代币余额和 ETH 支付 Gas 费用
        </p>
      </div>
    </div>
  );
};
