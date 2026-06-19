// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title EstateToken
/// @notice Simplified educational example for Taipei EstateX.
/// @dev This is not production-ready. It omits audits, access controls, KYC,
/// transfer restrictions, tax handling, and secure treasury management.
contract EstateToken {
    string public name = "Taipei EstateX Token";
    string public symbol = "ESTX";
    uint8 public decimals = 18;
    uint256 public totalSupply;

    address public owner;
    mapping(address => uint256) public balanceOf;

    event Transfer(address indexed from, address indexed to, uint256 amount);
    event RentalIncomeReceived(uint256 grossAmount, uint256 platformFee, uint256 netAmount);
    event RentalIncomeClaimed(address indexed investor, uint256 amount);

    uint256 public constant PLATFORM_FEE_BASIS_POINTS = 500; // 5%
    uint256 public rentalIncomePerToken;
    mapping(address => uint256) public claimedIncomePerToken;

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    constructor(uint256 initialSupply) {
        owner = msg.sender;
        totalSupply = initialSupply;
        balanceOf[msg.sender] = initialSupply;
        emit Transfer(address(0), msg.sender, initialSupply);
    }

    function transfer(address to, uint256 amount) external returns (bool) {
        require(to != address(0), "Invalid receiver");
        require(balanceOf[msg.sender] >= amount, "Insufficient balance");

        _claim(msg.sender);
        _claim(to);

        balanceOf[msg.sender] -= amount;
        balanceOf[to] += amount;
        emit Transfer(msg.sender, to, amount);
        return true;
    }

    function depositRentalIncome() external payable onlyOwner {
        require(msg.value > 0, "No income received");

        uint256 platformFee = (msg.value * PLATFORM_FEE_BASIS_POINTS) / 10_000;
        uint256 netAmount = msg.value - platformFee;

        rentalIncomePerToken += (netAmount * 1e18) / totalSupply;
        emit RentalIncomeReceived(msg.value, platformFee, netAmount);
    }

    function claimRentalIncome() external {
        _claim(msg.sender);
    }

    function pendingIncome(address investor) public view returns (uint256) {
        uint256 owedPerToken = rentalIncomePerToken - claimedIncomePerToken[investor];
        return (balanceOf[investor] * owedPerToken) / 1e18;
    }

    function _claim(address investor) internal {
        uint256 amount = pendingIncome(investor);
        claimedIncomePerToken[investor] = rentalIncomePerToken;

        if (amount > 0) {
            payable(investor).transfer(amount);
            emit RentalIncomeClaimed(investor, amount);
        }
    }
}
