/**
 * Web3 核心 Hook
 * 处理钱包连接、账户管理和网络交互
 */

import { useState, useEffect, useCallback } from 'react'
import { BrowserProvider, formatEther } from 'ethers'
import { WalletState, Web3Error, Web3ErrorType } from '@/types'

declare global {
    interface Window {
        ethereum?: any
    }
}

export const useWeb3 = () => {
    const [walletState, setWalletState] = useState<WalletState>({
        address: null,
        chainId: null,
        balance: null,
        isConnecting: false,
        isConnected: false,
        error: null,
    })

    const [provider, setProvider] = useState<BrowserProvider | null>(null)

    // 检查 MetaMask 是否安装
    const checkProvider = useCallback((): boolean => {
        if (typeof window.ethereum === 'undefined') {
            const error = new Web3Error('请安装 MetaMask', Web3ErrorType.NO_PROVIDER)
            setWalletState((prev) => ({ ...prev, error }))
            return false
        }
        return true
    }, [])

    // 获取账户余额
    const getBalance = useCallback(
        async (address: string): Promise<string | null> => {
            if (!provider) return null

            try {
                const balance = await provider.getBalance(address)
                return balance.toString()
            } catch (error) {
                console.error('获取余额失败:', error)
                return null
            }
        },
        [provider]
    )

    // 连接钱包
    const connect = useCallback(async () => {
        if (!checkProvider()) return

        setWalletState((prev) => ({ ...prev, isConnecting: true, error: null }))

        try {
            const web3Provider = new BrowserProvider(window.ethereum)
            setProvider(web3Provider)

            const accounts = await window.ethereum.request({
                method: 'eth_requestAccounts',
            })

            const network = await web3Provider.getNetwork()
            const address = accounts[0]
            const balance = await getBalance(address)

            setWalletState({
                address,
                chainId: Number(network.chainId),
                balance,
                isConnecting: false,
                isConnected: true,
                error: null,
            })
        } catch (error: any) {
            const web3Error =
                error.code === 4001
                    ? new Web3Error('用户拒绝连接', Web3ErrorType.USER_REJECTED)
                    : new Web3Error('连接失败', Web3ErrorType.NETWORK_ERROR)

            setWalletState((prev) => ({
                ...prev,
                isConnecting: false,
                error: web3Error,
            }))
        }
    }, [checkProvider, getBalance])

    // 断开连接
    const disconnect = useCallback(() => {
        setWalletState({
            address: null,
            chainId: null,
            balance: null,
            isConnecting: false,
            isConnected: false,
            error: null,
        })
        setProvider(null)
    }, [])

    // 切换网络
    const switchChain = useCallback(async (chainId: number) => {
        if (!checkProvider()) return

        try {
            await window.ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: `0x${chainId.toString(16)}` }],
            })
        } catch (error: any) {
            if (error.code === 4902) {
                throw new Web3Error('未添加此网络', Web3ErrorType.UNSUPPORTED_CHAIN)
            }
            throw new Web3Error('切换网络失败', Web3ErrorType.NETWORK_ERROR)
        }
    }, [checkProvider])

    // 监听账户变化
    useEffect(() => {
        if (!window.ethereum) return

        const handleAccountsChanged = (accounts: string[]) => {
            if (accounts.length === 0) {
                disconnect()
            } else if (accounts[0] !== walletState.address) {
                connect()
            }
        }

        const handleChainChanged = () => {
            window.location.reload()
        }

        window.ethereum.on('accountsChanged', handleAccountsChanged)
        window.ethereum.on('chainChanged', handleChainChanged)

        return () => {
            window.ethereum.removeListener('accountsChanged', handleAccountsChanged)
            window.ethereum.removeListener('chainChanged', handleChainChanged)
        }
    }, [walletState.address, connect, disconnect])

    // 自动连接（如果之前已连接）
    useEffect(() => {
        const autoConnect = async () => {
            if (!window.ethereum) return

            try {
                const accounts = await window.ethereum.request({
                    method: 'eth_accounts',
                })
                if (accounts.length > 0) {
                    await connect()
                }
            } catch (error) {
                console.error('自动连接失败:', error)
            }
        }

        autoConnect()
    }, [])

    return {
        ...walletState,
        provider,
        connect,
        disconnect,
        switchChain,
    }
}

