/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_CHAIN_ID: string
    readonly VITE_CHAIN_NAME: string
    readonly VITE_RPC_URL: string
    readonly VITE_CONTRACT_ADDRESS: string
    readonly VITE_ALCHEMY_API_KEY: string
    readonly VITE_INFURA_API_KEY: string
    readonly VITE_APP_NAME: string
    readonly VITE_APP_VERSION: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}

