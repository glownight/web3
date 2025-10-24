/**
 * ERC20 代币余额查询 Hook
 */

import { useState, useEffect, useCallback } from "react";
import { Contract, BrowserProvider } from "ethers";

// ERC20 标准 ABI（仅包含常用方法）
const ERC20_ABI = [
    "function balanceOf(address owner) view returns (uint256)",
    "function decimals() view returns (uint8)",
    "function symbol() view returns (string)",
    "function name() view returns (string)",
];

interface TokenInfo {
    balance: string;
    decimals: number;
    symbol: string;
    name: string;
    loading: boolean;
    error: Error | null;
}

export const useTokenBalance = (
    provider: BrowserProvider | null,
    tokenAddress: string,
    walletAddress: string | null
) => {
    const [tokenInfo, setTokenInfo] = useState<TokenInfo>({
        balance: "0",
        decimals: 18,
        symbol: "",
        name: "",
        loading: false,
        error: null,
    });

    const fetchTokenInfo = useCallback(async () => {
        if (!provider || !tokenAddress || !walletAddress) {
            return;
        }

        setTokenInfo((prev) => ({ ...prev, loading: true, error: null }));

        try {
            const contract = new Contract(tokenAddress, ERC20_ABI, provider);

            const [balance, decimals, symbol, name] = await Promise.all([
                contract.balanceOf(walletAddress),
                contract.decimals(),
                contract.symbol(),
                contract.name(),
            ]);

            setTokenInfo({
                balance: balance.toString(),
                decimals: Number(decimals),
                symbol,
                name,
                loading: false,
                error: null,
            });
        } catch (error: any) {
            setTokenInfo((prev) => ({
                ...prev,
                loading: false,
                error: error,
            }));
        }
    }, [provider, tokenAddress, walletAddress]);

    useEffect(() => {
        fetchTokenInfo();
    }, [fetchTokenInfo]);

    return {
        ...tokenInfo,
        refetch: fetchTokenInfo,
    };
};

