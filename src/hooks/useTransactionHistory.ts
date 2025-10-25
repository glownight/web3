/**
 * 真实交易历史查询 Hook
 */

import { useState, useEffect, useCallback } from "react";
import { BrowserProvider } from "ethers";
import { Transaction } from "@/types";

export const useTransactionHistory = (
    provider: BrowserProvider | null,
    address: string | null
) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchTransactions = useCallback(async () => {
        if (!provider || !address) {
            setTransactions([]);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // 获取最新区块号
            const latestBlock = await provider.getBlockNumber();
            const startBlock = Math.max(0, latestBlock - 1000); // 查询最近1000个区块

            const txList: Transaction[] = [];

            // 查询发送的交易
            for (let i = latestBlock; i > startBlock && txList.length < 20; i--) {
                try {
                    const block = await provider.getBlock(i, true);
                    if (!block || !block.transactions) continue;

                    for (const tx of block.transactions) {
                        if (typeof tx === "string") continue;

                        // 检查是否与该地址相关
                        if (
                            tx.from.toLowerCase() === address.toLowerCase() ||
                            tx.to?.toLowerCase() === address.toLowerCase()
                        ) {
                            const receipt = await provider.getTransactionReceipt(tx.hash);

                            txList.push({
                                hash: tx.hash,
                                from: tx.from,
                                to: tx.to || "0x0000000000000000000000000000000000000000",
                                value: tx.value.toString(),
                                timestamp: block.timestamp,
                                status: receipt?.status === 1 ? "confirmed" : "failed",
                            });

                            if (txList.length >= 20) break;
                        }
                    }
                } catch (err) {
                    console.error(`获取区块 ${i} 失败:`, err);
                }
            }

            // 按时间排序（最新的在前）
            txList.sort((a, b) => b.timestamp - a.timestamp);

            setTransactions(txList);
        } catch (err: any) {
            console.error("获取交易历史失败:", err);
            setError(err);
        } finally {
            setLoading(false);
        }
    }, [provider, address]);

    useEffect(() => {
        fetchTransactions();
    }, [fetchTransactions]);

    return {
        transactions,
        loading,
        error,
        refetch: fetchTransactions,
    };
};

