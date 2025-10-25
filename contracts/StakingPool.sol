// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title StakingPool
 * @dev 质押池合约，支持代币质押和收益分配
 * 
 * DeFi 功能：
 * - 质押代币
 * - 计算收益
 * - 提取质押
 * - 复利质押
 */
contract StakingPool is ReentrancyGuard, Ownable {
    IERC20 public stakingToken;
    IERC20 public rewardToken;
    
    // 年化收益率（基点，100% = 10000）
    uint256 public apy = 1000; // 10%
    
    // 质押信息
    struct StakeInfo {
        uint256 amount;
        uint256 startTime;
        uint256 lastClaimTime;
        uint256 totalClaimed;
    }
    
    mapping(address => StakeInfo) public stakes;
    
    uint256 public totalStaked;
    uint256 public minStakeAmount = 100 * 10**18; // 最小质押 100 代币
    
    // 事件
    event Staked(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);
    event RewardsClaimed(address indexed user, uint256 amount);
    event APYUpdated(uint256 newAPY);
    
    constructor(address _stakingToken, address _rewardToken) {
        stakingToken = IERC20(_stakingToken);
        rewardToken = IERC20(_rewardToken);
    }
    
    /**
     * @dev 质押代币
     */
    function stake(uint256 amount) external nonReentrant {
        require(amount >= minStakeAmount, "Amount too small");
        
        // 如果已有质押，先领取收益
        if (stakes[msg.sender].amount > 0) {
            _claimRewards(msg.sender);
        }
        
        // 转入代币
        require(
            stakingToken.transferFrom(msg.sender, address(this), amount),
            "Transfer failed"
        );
        
        // 更新质押信息
        stakes[msg.sender].amount += amount;
        stakes[msg.sender].startTime = block.timestamp;
        stakes[msg.sender].lastClaimTime = block.timestamp;
        
        totalStaked += amount;
        
        emit Staked(msg.sender, amount);
    }
    
    /**
     * @dev 提取质押
     */
    function withdraw(uint256 amount) external nonReentrant {
        StakeInfo storage stakeInfo = stakes[msg.sender];
        require(stakeInfo.amount >= amount, "Insufficient staked amount");
        
        // 先领取收益
        _claimRewards(msg.sender);
        
        // 更新状态
        stakeInfo.amount -= amount;
        totalStaked -= amount;
        
        // 转出代币
        require(stakingToken.transfer(msg.sender, amount), "Transfer failed");
        
        emit Withdrawn(msg.sender, amount);
    }
    
    /**
     * @dev 领取收益
     */
    function claimRewards() external nonReentrant {
        _claimRewards(msg.sender);
    }
    
    /**
     * @dev 计算待领取收益
     */
    function calculateRewards(address user) public view returns (uint256) {
        StakeInfo memory stakeInfo = stakes[user];
        
        if (stakeInfo.amount == 0) {
            return 0;
        }
        
        uint256 timeStaked = block.timestamp - stakeInfo.lastClaimTime;
        uint256 reward = (stakeInfo.amount * apy * timeStaked) / (365 days * 10000);
        
        return reward;
    }
    
    /**
     * @dev 内部领取收益函数
     */
    function _claimRewards(address user) internal {
        uint256 reward = calculateRewards(user);
        
        if (reward > 0) {
            stakes[user].lastClaimTime = block.timestamp;
            stakes[user].totalClaimed += reward;
            
            require(rewardToken.transfer(user, reward), "Reward transfer failed");
            
            emit RewardsClaimed(user, reward);
        }
    }
    
    /**
     * @dev 设置 APY
     */
    function setAPY(uint256 newAPY) external onlyOwner {
        require(newAPY <= 10000, "APY too high"); // 最高 100%
        apy = newAPY;
        emit APYUpdated(newAPY);
    }
    
    /**
     * @dev 设置最小质押金额
     */
    function setMinStakeAmount(uint256 newAmount) external onlyOwner {
        minStakeAmount = newAmount;
    }
    
    /**
     * @dev 获取用户质押信息
     */
    function getStakeInfo(address user) external view returns (
        uint256 amount,
        uint256 startTime,
        uint256 pendingRewards,
        uint256 totalClaimed
    ) {
        StakeInfo memory stakeInfo = stakes[user];
        return (
            stakeInfo.amount,
            stakeInfo.startTime,
            calculateRewards(user),
            stakeInfo.totalClaimed
        );
    }
}

