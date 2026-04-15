// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

// =============================================
// 실습 8: 모디파이어 (Modifier)
// =============================================
// 빈칸을 채워서 modifier를 직접 만들어보세요!
//
// [실습 순서]
// 1. 빈칸을 채운 뒤 컴파일 & 배포
// 2. owner 확인 → 배포한 주소 확인
//
// [owner 계정으로]
// 3. changeOwner(다른주소) → 성공 확인
//
// [다른 계정으로 (Remix 계정 변경)]
// 4. changeOwner() 호출 → "Not the owner" 에러 확인
//
// [buy() 테스트]
// 5. value 100 이상 입력 후 buy() → "Purchase success!" 확인
// 6. value 50 입력 후 buy() → "Not enough ETH" 에러 확인
// =============================================

contract Owned {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    //TODO: onlyOwner modifier를 완성해보세요
    //          owner가 아닌 사람이 호출하면 에러가 나야 합니다
    ________ onlyOwner() {
        require(msg.sender == owner, "Not the owner");
        ________ // 실제 함수 본문이 실행되는 자리
    }

    //TODO: onlyOwner modifier를 함수에 적용해보세요
    function changeOwner(address newOwner) public onlyOwner {
        owner = newOwner;
    }

    //TODO: costs modifier를 완성해보세요
    //          최소 amount 이상의 ETH를 보내야 합니다
    ________ costs(uint amount) {
        require(msg.value >= amount, "Not enough ETH");
        ________
    }

    //TODO: costs(100) modifier를 적용해보세요
    function buy() public ________ costs(100) returns (string memory) {
        return "Purchase success!";
    }
}
