/**
 * 代币余额查询组件
 */

import { useState } from "react";
import { useWeb3, useTokenBalance } from "@/hooks";
import { formatBalance } from "@/utils";
import styles from "./TokenBalanceQuery.module.css";

// 常见代币列表
const POPULAR_TOKENS = [
  {
    name: "USDT",
    address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    logo: "💵",
  },
  {
    name: "USDC",
    address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    logo: "💲",
  },
  {
    name: "DAI",
    address: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
    logo: "💰",
  },
  {
    name: "WETH",
    address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
    logo: "💎",
  },
  {
    name: "UNI",
    address: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
    logo: "🦄",
  },
  {
    name: "LINK",
    address: "0x514910771AF9Ca656af840dff83E8264EcF986CA",
    logo: "🔗",
  },
];

export const TokenBalanceQuery: React.FC = () => {
  const { provider, address } = useWeb3();
  const [selectedToken, setSelectedToken] = useState(POPULAR_TOKENS[0].address);

  const { balance, symbol, name, decimals, loading } = useTokenBalance(
    provider,
    selectedToken,
    address
  );

  if (!address) {
    return (
      <div className={styles.container}>
        <p className={styles.placeholder}>连接钱包后查询代币余额</p>
      </div>
    );
  }

  const selectedTokenInfo = POPULAR_TOKENS.find((t) => t.address === selectedToken);

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>代币余额查询</h3>

      <div className={styles.tokenGrid}>
        {POPULAR_TOKENS.map((token) => (
          <button
            key={token.address}
            className={`${styles.tokenCard} ${
              selectedToken === token.address ? styles.tokenCardActive : ""
            }`}
            onClick={() => setSelectedToken(token.address)}
          >
            <span className={styles.tokenLogo}>{token.logo}</span>
            <span className={styles.tokenName}>{token.name}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>查询中...</p>
        </div>
      ) : (
        <div className={styles.result}>
          <div className={styles.resultHeader}>
            <span className={styles.resultLogo}>{selectedTokenInfo?.logo}</span>
            <div className={styles.resultInfo}>
              <div className={styles.resultName}>{name || "加载中..."}</div>
              <div className={styles.resultSymbol}>{symbol || "..."}</div>
            </div>
          </div>

          <div className={styles.resultBalance}>
            <div className={styles.balanceLabel}>您的余额</div>
            <div className={styles.balanceValue}>
              {balance ? (
                <>
                  {(Number(balance) / Math.pow(10, decimals)).toLocaleString("en-US", {
                    maximumFractionDigits: 4,
                  })}{" "}
                  {symbol}
                </>
              ) : (
                "0 " + symbol
              )}
            </div>
          </div>

          <div className={styles.details}>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>合约地址:</span>
              <span className={styles.detailValue}>{selectedToken}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>精度:</span>
              <span className={styles.detailValue}>{decimals} 位小数</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
