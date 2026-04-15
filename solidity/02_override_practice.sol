// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

// =============================================
// 실습 2: 오버라이드 (Override)
// =============================================
// 빈칸을 채워서 오버라이드를 완성해보세요!
//
// [실습 순서]
// 1. 빈칸을 채운 뒤 컴파일
// 2. Dog 배포 → speak() → "Woof!" 확인
// 3. Cat 배포 → speak() → "Meow!" 확인
// =============================================

contract Animal {
    // TODO: 자식이 재정의할 수 있도록 키워드를 추가하세요
    function speak() public pure ________ returns (string memory) {
        return "Animal Sound";
    }
}

contract Dog is Animal {
    // TODO: 부모 함수를 재정의하는 키워드를 채워보세요
    function speak() public pure ________ returns (string memory) {
        return ________;
    }
}

contract Cat is Animal {
    // TODO: Cat도 동일하게 채워보세요
    function speak() public pure ________ returns (string memory) {
        return ________;
    }
}
