// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

// =============================================
// 실습 7: 예외 처리
// =============================================
// 빈칸을 채워서 에러 처리를 구현해보세요!
//
// [실습 순서]
// 1. 빈칸을 채운 뒤 컴파일 & 배포
// 참고: revert 캐치 -> catch Error, assert 캐치 -> catch Panic
// 실행: num = 1, num = 2, num = 0 실행해보세요
// =============================================

contract TryCatch {
    event ErrorReason1(string reason);
    event ErrorReason2(uint errorCode);
    event ErrorReason3(bytes lowLevelData);

    function outputOnlyOne(uint num) public pure returns(uint){
        if(num >= 2){
            revert("num should be 1");
        }
        if(num == 0){
            assert(false);
            //1/num;
        }
        return 1;
    }

    function outputOnlyOneTryCatch(uint num) public returns(uint256, bool){
        ________ this.outputOnlyOne(num) returns (uint value){
            return (value, true);
        } ________ ________(string memory reason) {
            emit ErrorReason1(reason);
            return (0, false);
        } ________ ________(uint errorCode) {
            emit ErrorReason2(errorCode);
            return (0, false);
        } ________ (bytes memory lowLevelData) {
            emit ErrorReason3(lowLevelData);
            return (0, false);
        }
    }
}