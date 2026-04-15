// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

// =============================================
// 실습 4: super 키워드
// =============================================
// 빈칸을 채워서 부모 함수를 함께 호출해보세요!
//
// [실습 순서]
// 1. 빈칸을 채운 뒤 컴파일
// 2. Dog 배포 → speak() 호출
//    → "Animal sound : Woof!" 반환 확인
// =============================================

contract Animal {
    function speak() public pure ________ returns (string memory) {
        return "Animal Sound";
    }
}

contract Dog is Animal {
    function speak() public pure ________ returns (string memory) {
        // TODO: 부모의 speak()를 호출하는 코드를 채워보세요
        string memory parentSound = ________.speak();

        return string.concat(parentSound, ________);
    }
}
