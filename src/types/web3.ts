/**
 * Web3 相关类型定义
 */

export interface WalletState {
    address: string | null
    chainId: number | null
    balance: string | null
    isConnecting: boolean
    isConnected: boolean
    error: Error | null
}

export interface NetworkInfo {
    chainId: number
    name: string
    symbol: string
    rpcUrl: string
    blockExplorer: string
}

export interface Transaction {
    hash: string
    from: string
    to: string
    value: string
    timestamp: number
    status: 'pending' | 'confirmed' | 'failed'
}

export interface ContractCallParams {
    contractAddress: string
    abi: any[]
    method: string
    params?: any[]
}

export interface TokenBalance {
    symbol: string
    balance: string
    decimals: number
    contractAddress: string
}

// 错误类型
export enum Web3ErrorType {
    USER_REJECTED = 'USER_REJECTED',
    NETWORK_ERROR = 'NETWORK_ERROR',
    INSUFFICIENT_FUNDS = 'INSUFFICIENT_FUNDS',
    UNSUPPORTED_CHAIN = 'UNSUPPORTED_CHAIN',
    NO_PROVIDER = 'NO_PROVIDER',
    UNKNOWN = 'UNKNOWN',
}

export class Web3Error extends Error {
    type: Web3ErrorType

    constructor(message: string, type: Web3ErrorType = Web3ErrorType.UNKNOWN) {
        super(message)
        this.type = type
        this.name = 'Web3Error'
    }
}

