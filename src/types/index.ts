/**
 * 类型定义导出
 */

export * from './web3'

// 通用类型
export interface BaseComponentProps {
    className?: string
    children?: React.ReactNode
}

export type Status = 'idle' | 'loading' | 'success' | 'error'

export interface AsyncState<T> {
    data: T | null
    status: Status
    error: Error | null
}

