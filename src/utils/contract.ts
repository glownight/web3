/**
 * 合约相关工具函数
 */

// ERC20 标准 ABI
export const ERC20_ABI = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function decimals() view returns (uint8)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address owner) view returns (uint256)",
    "function transfer(address to, uint256 amount) returns (bool)",
    "function allowance(address owner, address spender) view returns (uint256)",
    "function approve(address spender, uint256 amount) returns (bool)",
    "function transferFrom(address from, address to, uint256 amount) returns (bool)",
    "event Transfer(address indexed from, address indexed to, uint256 value)",
    "event Approval(address indexed owner, address indexed spender, uint256 value)",
];

// ERC721 (NFT) 标准 ABI
export const ERC721_ABI = [
    "function balanceOf(address owner) view returns (uint256)",
    "function ownerOf(uint256 tokenId) view returns (address)",
    "function safeTransferFrom(address from, address to, uint256 tokenId)",
    "function transferFrom(address from, address to, uint256 tokenId)",
    "function approve(address to, uint256 tokenId)",
    "function setApprovalForAll(address operator, bool approved)",
    "function getApproved(uint256 tokenId) view returns (address)",
    "function isApprovedForAll(address owner, address operator) view returns (bool)",
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function tokenURI(uint256 tokenId) view returns (string)",
    "event Transfer(address indexed from, address indexed to, uint256 indexed tokenId)",
    "event Approval(address indexed owner, address indexed approved, uint256 indexed tokenId)",
];

/**
 * 解析交易错误信息
 */
export const parseTransactionError = (error: any): string => {
    if (error.code === 4001) {
        return "用户拒绝了交易";
    }

    if (error.code === -32603) {
        return "交易失败：内部错误";
    }

    if (error.message?.includes("insufficient funds")) {
        return "余额不足";
    }

    if (error.message?.includes("gas required exceeds allowance")) {
        return "Gas 费用超出限制";
    }

    if (error.message?.includes("nonce too low")) {
        return "Nonce 值过低，请重试";
    }

    return error.message || "交易失败";
};

/**
 * 估算 Gas 费用
 */
export const estimateGasCost = async (
    provider: any,
    transaction: any
): Promise<bigint> => {
    try {
        const gasEstimate = await provider.estimateGas(transaction);
        const feeData = await provider.getFeeData();
        const gasPrice = feeData.gasPrice || BigInt(0);

        return gasEstimate * gasPrice;
    } catch (error) {
        console.error("估算 Gas 失败:", error);
        throw error;
    }
};

