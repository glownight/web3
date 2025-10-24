/**
 * 应用配置中心
 * 统一管理所有环境变量和配置项
 */

export const config = {
    // 区块链网络配置
    chain: {
        id: Number(import.meta.env.VITE_CHAIN_ID) || 1,
        name: import.meta.env.VITE_CHAIN_NAME || 'Ethereum Mainnet',
        rpcUrl: import.meta.env.VITE_RPC_URL || '',
    },

    // 合约配置
    contracts: {
        mainContract: import.meta.env.VITE_CONTRACT_ADDRESS || '',
    },

    // API配置
    api: {
        alchemyKey: import.meta.env.VITE_ALCHEMY_API_KEY || '',
        infuraKey: import.meta.env.VITE_INFURA_API_KEY || '',
    },

    // 应用配置
    app: {
        name: import.meta.env.VITE_APP_NAME || 'Web3 React App',
        version: import.meta.env.VITE_APP_VERSION || '1.0.0',
    },
} as const

// 支持的网络配置
export const SUPPORTED_CHAINS = {
    MAINNET: {
        chainId: 1,
        name: 'Ethereum Mainnet',
        symbol: 'ETH',
        rpcUrl: 'https://eth-mainnet.g.alchemy.com/v2/',
        blockExplorer: 'https://etherscan.io',
    },
    SEPOLIA: {
        chainId: 11155111,
        name: 'Sepolia Testnet',
        symbol: 'ETH',
        rpcUrl: 'https://eth-sepolia.g.alchemy.com/v2/',
        blockExplorer: 'https://sepolia.etherscan.io',
    },
    POLYGON: {
        chainId: 137,
        name: 'Polygon Mainnet',
        symbol: 'MATIC',
        rpcUrl: 'https://polygon-rpc.com',
        blockExplorer: 'https://polygonscan.com',
    },
} as const

export type SupportedChainId = keyof typeof SUPPORTED_CHAINS

