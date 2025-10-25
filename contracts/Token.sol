// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title CustomToken
 * @dev ERC20 代币合约，包含安全性考虑和高级功能
 * 
 * 功能特性：
 * - 防重入攻击（ReentrancyGuard）
 * - 权限控制（Ownable）
 * - 铸币和销毁
 * - 转账限制
 */
contract CustomToken is ERC20, Ownable, ReentrancyGuard {
    // 最大供应量
    uint256 public constant MAX_SUPPLY = 1000000000 * 10**18; // 10亿代币
    
    // 转账限制
    uint256 public maxTransferAmount;
    bool public transfersEnabled = true;
    
    // 事件
    event TransfersEnabled(bool enabled);
    event MaxTransferAmountUpdated(uint256 amount);
    
    constructor() ERC20("CustomToken", "CTK") {
        maxTransferAmount = MAX_SUPPLY;
        _mint(msg.sender, 1000000 * 10**18); // 初始铸造 100万
    }
    
    /**
     * @dev 铸造新代币
     * @param to 接收地址
     * @param amount 数量
     */
    function mint(address to, uint256 amount) external onlyOwner {
        require(totalSupply() + amount <= MAX_SUPPLY, "Exceeds max supply");
        _mint(to, amount);
    }
    
    /**
     * @dev 销毁代币
     * @param amount 数量
     */
    function burn(uint256 amount) external {
        _burn(msg.sender, amount);
    }
    
    /**
     * @dev 设置转账开关
     */
    function setTransfersEnabled(bool _enabled) external onlyOwner {
        transfersEnabled = _enabled;
        emit TransfersEnabled(_enabled);
    }
    
    /**
     * @dev 设置最大转账金额
     */
    function setMaxTransferAmount(uint256 _amount) external onlyOwner {
        maxTransferAmount = _amount;
        emit MaxTransferAmountUpdated(_amount);
    }
    
    /**
     * @dev 重写转账函数，添加安全检查
     */
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal virtual override {
        super._beforeTokenTransfer(from, to, amount);
        
        // 跳过铸造和销毁的检查
        if (from != address(0) && to != address(0)) {
            require(transfersEnabled, "Transfers are disabled");
            require(amount <= maxTransferAmount, "Exceeds max transfer amount");
        }
    }
}

