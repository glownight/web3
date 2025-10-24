/**
 * 智能合约交互 Hook
 */

import { useState, useCallback } from 'react'
import { Contract, BrowserProvider } from 'ethers'
import { ContractCallParams, AsyncState } from '@/types'

export const useContract = (provider: BrowserProvider | null) => {
    const [state, setState] = useState<AsyncState<any>>({
        data: null,
        status: 'idle',
        error: null,
    })

    // 读取合约数据
    const readContract = useCallback(
        async ({ contractAddress, abi, method, params = [] }: ContractCallParams) => {
            if (!provider) {
                setState({
                    data: null,
                    status: 'error',
                    error: new Error('未连接 Provider'),
                })
                return null
            }

            setState({ data: null, status: 'loading', error: null })

            try {
                const contract = new Contract(contractAddress, abi, provider)
                const result = await contract[method](...params)

                setState({ data: result, status: 'success', error: null })
                return result
            } catch (error: any) {
                setState({ data: null, status: 'error', error })
                throw error
            }
        },
        [provider]
    )

    // 写入合约数据（需要签名）
    const writeContract = useCallback(
        async ({ contractAddress, abi, method, params = [] }: ContractCallParams) => {
            if (!provider) {
                setState({
                    data: null,
                    status: 'error',
                    error: new Error('未连接 Provider'),
                })
                return null
            }

            setState({ data: null, status: 'loading', error: null })

            try {
                const signer = await provider.getSigner()
                const contract = new Contract(contractAddress, abi, signer)
                const tx = await contract[method](...params)
                const receipt = await tx.wait()

                setState({ data: receipt, status: 'success', error: null })
                return receipt
            } catch (error: any) {
                setState({ data: null, status: 'error', error })
                throw error
            }
        },
        [provider]
    )

    return {
        ...state,
        readContract,
        writeContract,
    }
}

