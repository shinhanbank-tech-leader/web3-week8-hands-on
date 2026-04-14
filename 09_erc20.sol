// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// ERC-20 최소 인터페이스
interface IERC20 {
    // 이벤트
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);

    // 조회
    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);

    // 전송/승인
    function transfer(address to, uint256 value) external returns (bool);
    function approve(address spender, uint256 value) external returns (bool);
    function transferFrom(address from, address to, uint256 value) external returns (bool);
}

contract MyToken is IERC20 {
    // 메타데이터
    string public name;
    string public symbol;
    uint8  private _decimals;

    // 상태
    uint256 public override totalSupply;
    mapping(address => uint256) private _balances;
    mapping(address => mapping(address => uint256)) private _allowances;

    constructor(
        string memory _name,
        string memory _symbol,
        uint8 decimals_,
        uint256 initialSupplyHuman // 사람 기준 수량(예: 1_000_000)
    ) {
        name = _name;
        symbol = _symbol;
        _decimals = decimals_;
        uint256 initial = initialSupplyHuman * (10 ** decimals_);
        _mint(msg.sender, initial); // 배포자(A)에게 전량 발행
    }

    // 관례적으로 제공(메타데이터)
    function decimals() public view returns (uint8) { return _decimals; }

    // ----- 조회 -----
    function balanceOf(address account) public view override returns (uint256) {
        return _balances[account];
    }

    function allowance(address owner, address spender) public view override returns (uint256) {
        return _allowances[owner][spender];
    }

    // ----- 전송/승인 -----
    function transfer(address to, uint256 value) public override returns (bool) {
        _transfer(msg.sender, to, value);
        return true;
    }

    function approve(address spender, uint256 value) public override returns (bool) {
        _approve(msg.sender, spender, value);
        return true;
    }

    function transferFrom(address from, address to, uint256 value) public override returns (bool) {
        uint256 cur = _allowances[from][msg.sender];
        require(cur >= value, "ERC20: insufficient allowance");
        unchecked { _approve(from, msg.sender, cur - value); }
        _transfer(from, to, value);
        return true;
    }

    // ----- 내부 -----
    function _transfer(address from, address to, uint256 value) internal {
        require(to != address(0), "ERC20: to zero");
        uint256 bal = _balances[from];
        require(bal >= value, "ERC20: balance");
        unchecked { _balances[from] = bal - value; }
        _balances[to] += value;
        emit Transfer(from, to, value);
    }

    function _approve(address owner, address spender, uint256 value) internal {
        require(owner != address(0) && spender != address(0), "ERC20: zero");
        _allowances[owner][spender] = value;
        emit Approval(owner, spender, value);
    }

    function _mint(address to, uint256 value) internal {
        require(to != address(0), "ERC20: mint zero");
        totalSupply += value;
        _balances[to] += value;
        emit Transfer(address(0), to, value);
    }
}
