// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

// =============================================
// 실습 1: 상속 기본 (Inheritance Basic)
// =============================================
// 빈칸을 채워서 상속 관계를 완성해보세요!
//
// [실습 순서]
// 1. TODO를 작성해보세요
// 2. Dog 컨트랙트 배포
// 3. speak() 호출 → "Animal Sound" 반환 확인
// 4. name 변수 확인 → "Animal" 반환 확인
// =============================================

contract Animal {
    string public name = "Animal";

    function speak() public pure returns (string memory) {
        return "Animal Sound";
    }
}

// TODO: Animal을 상속받는 Dog 컨트랙트 생성

