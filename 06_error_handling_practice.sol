// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

// =============================================
// 실습 6: revert / require / assert
// =============================================
// 빈칸을 채워서 에러 처리를 구현해보세요!
//
// [실습 순서]
// 1. 빈칸을 채운 뒤 컴파일 & 배포 (balance = 100)
//
// [require 테스트]
// 2. withdraw(50) → 성공, balance = 50 확인
// 3. withdraw(200) → "Insufficient balance" 에러 확인
//
// [revert 테스트]
// 4. checkAge(20) → 성공
// 5. checkAge(15) → "Must be 18 or older" 에러 확인
//
// [assert 테스트]
// 6. 컴파일러 버전을 변경하며 runAssert, divisionByZero 함수 실행해보기
// =============================================

contract ErrorExample {
    uint public balance = 100;

    function withdraw(uint amount) public {
        //TODO: [require] amount가 balance 이하일 때만 실행되도록
        //          조건과 에러 메시지를 채워보세요
        ________(amount <= balance, "Insufficient balance");
        balance -= amount;
    }

    function checkAge(uint age) public pure {
        if (age < 18) {
            //TODO: [revert] 조건 없이 강제로 에러를 발생시키는 함수를 채워보세요
            ________("Must be 18 or older");
        }
    }

    function runAssert(bool _bool) public pure returns(bool) {
        assert(_bool);
        return _bool;
    }

    function divisionByZero(uint num1, uint num2) public pure returns(uint) {
        return num1/num2;
    }
}