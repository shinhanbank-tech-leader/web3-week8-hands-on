// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

// =============================================
// 실습 3: 다중 상속 (Multiple Inheritance)
// =============================================
// 빈칸을 채워서 다중 상속을 완성해보세요!
//
// [실습 순서]
// 1. 빈칸을 채운 뒤 컴파일
// 2. C 배포 → hello() → "Hello from C" 확인
// 3. C 배포 → greet() → "Hi from A" 확인 (자동 상속)
// 4. D 배포 → 다중 삭속 순서 확인 - 부모 컨트랙트 순서를 바꿔보고 순서를 확인해보세요
// =============================================

contract A {
    // TODO: 자식이 재정의 가능하도록 키워드를 채워보세요
    function hello() public pure ________ returns (string memory) {
        return "Hello from A";
    }

    function greet() public pure virtual returns (string memory) {
        return "Hi from A";
    }
}

contract B {
    // TODO: 동일하게 채워보세요
    function hello() public pure ________ returns (string memory) {
        return "Hello from B";
    }
}

// TODO: A와 B를 모두 상속받도록 채워보세요
contract C is ________, ________ {

    // TODO: 두 부모 모두에 hello()가 있을 때 override 옆에 뭘 써야 할까요?
    function hello() public pure override(________, ________) returns (string memory) {
        return "Hello from C";
    }
}

// TODO: A와 B를 모두 상속받도록 채워보세요
contract D is ________, ________ {

    // TODO: 부모 컨트랙트 순서를 바꿔보고 함수 결과를 확인해보세요
    function hello() public pure override(________, ________) returns (string memory) {
        return super.hello();
    }
}
