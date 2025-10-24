/**
 * 智能合约交互示例
 * 演示如何使用 useContract Hook
 */

import { useState } from "react";
import { useWeb3, useContract } from "@/hooks";
import { ERC20_ABI } from "@/utils";

// 示例：USDT 合约地址（主网）
const USDT_ADDRESS = "0xdAC17F958D2ee523a2206206994597C13D831ec7";

export const ContractExample: React.FC = () => {
  const { provider, address } = useWeb3();
  const { readContract, writeContract, status, error } = useContract(provider);
  const [balance, setBalance] = useState<string>("");
  const [recipient, setRecipient] = useState<string>("");
  const [amount, setAmount] = useState<string>("");

  // 读取代币余额
  const handleReadBalance = async () => {
    if (!address) return;

    try {
      const result = await readContract({
        contractAddress: USDT_ADDRESS,
        abi: ERC20_ABI,
        method: "balanceOf",
        params: [address],
      });

      // 转换为可读格式（USDT 是 6 位小数）
      const balanceInUSDT = Number(result) / 1e6;
      setBalance(balanceInUSDT.toFixed(2));
    } catch (err) {
      console.error("读取余额失败:", err);
    }
  };

  // 转账代币
  const handleTransfer = async () => {
    if (!recipient || !amount) {
      alert("请输入接收地址和金额");
      return;
    }

    try {
      // 转换金额（USDT 是 6 位小数）
      const amountInWei = BigInt(Number(amount) * 1e6);

      const receipt = await writeContract({
        contractAddress: USDT_ADDRESS,
        abi: ERC20_ABI,
        method: "transfer",
        params: [recipient, amountInWei],
      });

      console.log("交易成功:", receipt);
      alert("转账成功！");

      // 重新读取余额
      handleReadBalance();
    } catch (err) {
      console.error("转账失败:", err);
      alert("转账失败，请查看控制台");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>
      <h2>智能合约交互示例</h2>
      <p style={{ color: "#666" }}>此示例演示如何与 USDT 合约交互</p>

      {/* 读取余额 */}
      <div style={{ marginTop: "20px", padding: "15px", background: "#f5f5f5" }}>
        <h3>读取余额</h3>
        <button
          onClick={handleReadBalance}
          disabled={!address || status === "loading"}
          style={{
            padding: "10px 20px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {status === "loading" ? "读取中..." : "查询 USDT 余额"}
        </button>

        {balance && (
          <div style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
            余额: {balance} USDT
          </div>
        )}
      </div>

      {/* 转账 */}
      <div style={{ marginTop: "20px", padding: "15px", background: "#f5f5f5" }}>
        <h3>转账</h3>
        <div style={{ marginBottom: "10px" }}>
          <label>接收地址:</label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="0x..."
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              border: "1px solid #ddd",
              borderRadius: "4px",
            }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>金额 (USDT):</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              border: "1px solid #ddd",
              borderRadius: "4px",
            }}
          />
        </div>

        <button
          onClick={handleTransfer}
          disabled={!address || status === "loading"}
          style={{
            padding: "10px 20px",
            background: "#10b981",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {status === "loading" ? "处理中..." : "发送"}
        </button>
      </div>

      {/* 错误信息 */}
      {error && (
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            background: "#fee",
            color: "#c00",
            borderRadius: "5px",
          }}
        >
          错误: {error.message}
        </div>
      )}

      {/* 使用说明 */}
      <div style={{ marginTop: "30px", fontSize: "14px", color: "#666" }}>
        <h4>代码示例:</h4>
        <pre
          style={{
            background: "#282c34",
            color: "#abb2bf",
            padding: "15px",
            borderRadius: "5px",
            overflow: "auto",
          }}
        >
          {`// 读取合约数据
const result = await readContract({
  contractAddress: '0x...',
  abi: ERC20_ABI,
  method: 'balanceOf',
  params: [address]
});

// 写入合约数据
const receipt = await writeContract({
  contractAddress: '0x...',
  abi: ERC20_ABI,
  method: 'transfer',
  params: [recipient, amount]
});`}
        </pre>
      </div>
    </div>
  );
};
