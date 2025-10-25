/**
 * 地址浏览器组件 - 查询任意地址信息
 */

import { useState } from "react";
import { useWeb3 } from "@/hooks";
import { formatAddress, formatBalance, isValidAddress } from "@/utils";
import styles from "./AddressExplorer.module.css";

export const AddressExplorer: React.FC = () => {
  const { provider } = useWeb3();
  const [searchAddress, setSearchAddress] = useState("");
  const [addressInfo, setAddressInfo] = useState<{
    balance: string;
    txCount: number;
    isContract: boolean;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!provider) {
      setError("请先连接钱包");
      return;
    }

    if (!searchAddress) {
      setError("请输入地址");
      return;
    }

    if (!isValidAddress(searchAddress)) {
      setError("无效的以太坊地址");
      return;
    }

    setLoading(true);
    setError("");
    setAddressInfo(null);

    try {
      // 获取余额
      const balance = await provider.getBalance(searchAddress);

      // 获取交易计数
      const txCount = await provider.getTransactionCount(searchAddress);

      // 检查是否为合约
      const code = await provider.getCode(searchAddress);
      const isContract = code !== "0x";

      setAddressInfo({
        balance: balance.toString(),
        txCount,
        isContract,
      });
    } catch (error: any) {
      setError("查询失败: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const quickFill = (address: string) => {
    setSearchAddress(address);
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>地址浏览器</h3>

      <div className={styles.searchBox}>
        <input
          type="text"
          className={styles.input}
          placeholder="输入以太坊地址 0x..."
          value={searchAddress}
          onChange={(e) => setSearchAddress(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSearch()}
        />
        <button
          className={styles.searchButton}
          onClick={handleSearch}
          disabled={loading}
        >
          {loading ? "查询中..." : "🔍 查询"}
        </button>
      </div>

      <div className={styles.quickButtons}>
        <span className={styles.quickLabel}>快速示例:</span>
        <button
          className={styles.quickButton}
          onClick={() => quickFill("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")}
        >
          Vitalik
        </button>
        <button
          className={styles.quickButton}
          onClick={() => quickFill("0xde0B295669a9FD93d5F28D9Ec85E40f4cb697BAe")}
        >
          Ethereum Foundation
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {addressInfo && (
        <div className={styles.result}>
          <div className={styles.resultHeader}>
            <span className={styles.addressIcon}>
              {addressInfo.isContract ? "📜" : "👤"}
            </span>
            <div className={styles.addressInfo}>
              <div className={styles.addressType}>
                {addressInfo.isContract ? "智能合约" : "外部账户 (EOA)"}
              </div>
              <div className={styles.addressValue}>{searchAddress}</div>
              <div className={styles.addressShort}>{formatAddress(searchAddress)}</div>
            </div>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>💰</div>
              <div className={styles.statContent}>
                <div className={styles.statLabel}>余额</div>
                <div className={styles.statValue}>
                  {formatBalance(addressInfo.balance)} ETH
                </div>
                <div className={styles.statSubValue}>
                  ${(Number(formatBalance(addressInfo.balance)) * 2000).toFixed(2)} USD
                </div>
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}>📊</div>
              <div className={styles.statContent}>
                <div className={styles.statLabel}>交易数量</div>
                <div className={styles.statValue}>
                  {addressInfo.txCount.toLocaleString()}
                </div>
                <div className={styles.statSubValue}>笔交易</div>
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                {addressInfo.isContract ? "📝" : "🔑"}
              </div>
              <div className={styles.statContent}>
                <div className={styles.statLabel}>账户类型</div>
                <div className={styles.statValue}>
                  {addressInfo.isContract ? "合约" : "EOA"}
                </div>
                <div className={styles.statSubValue}>
                  {addressInfo.isContract ? "智能合约账户" : "外部拥有账户"}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.actionButton}
              onClick={() =>
                window.open(`https://etherscan.io/address/${searchAddress}`, "_blank")
              }
            >
              🔗 在 Etherscan 查看
            </button>
            <button
              className={styles.actionButton}
              onClick={() => navigator.clipboard.writeText(searchAddress)}
            >
              📋 复制地址
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
