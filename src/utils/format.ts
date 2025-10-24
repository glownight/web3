/**
 * 格式化工具函数
 */

import { ethers } from 'ethers'

/**
 * 格式化地址 - 显示前6位和后4位
 */
export const formatAddress = (address: string | null): string => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
}

/**
 * 格式化余额 - 从 Wei 转换为 Ether
 */
export const formatBalance = (balance: string | null, decimals = 4): string => {
    if (!balance) return '0'
    try {
        const formatted = ethers.formatEther(balance)
        return parseFloat(formatted).toFixed(decimals)
    } catch (error) {
        console.error('Error formatting balance:', error)
        return '0'
    }
}

/**
 * 格式化金额 - 添加千分位分隔符
 */
export const formatNumber = (num: number | string): string => {
    return Number(num).toLocaleString('en-US')
}

/**
 * 格式化时间戳
 */
export const formatTimestamp = (timestamp: number): string => {
    return new Date(timestamp * 1000).toLocaleString()
}

/**
 * 验证以太坊地址
 */
export const isValidAddress = (address: string): boolean => {
    return ethers.isAddress(address)
}

/**
 * 将 Ether 转换为 Wei
 */
export const parseEther = (ether: string): bigint => {
    return ethers.parseEther(ether)
}

