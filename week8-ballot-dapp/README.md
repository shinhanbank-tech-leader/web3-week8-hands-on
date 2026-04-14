# 🗳️ Ballot DApp

Remix IDE의 `Ballot.sol` 스마트 컨트랙트와 연동되는 Node.js 기반 투표 디앱입니다.  
MetaMask를 통해 블록체인과 직접 상호작용하며, 별도의 백엔드 API 없이 `ethers.js`로 컨트랙트를 호출합니다.

---

## 📁 프로젝트 구조

```
ballot-dapp/
├── server.js             # Express 정적 파일 서버
├── package.json
├── .gitignore
└── public/
    ├── index.html        # 메인 UI
    ├── style.css         # 스타일
    ├── app.js            # ethers.js 클라이언트 로직
    └── ballot.abi.json   # Ballot 컨트랙트 ABI
```

---

## ✅ 사전 요구사항

| 항목 | 버전 |
|---|---|
| Node.js | v18 이상 권장 |
| npm | v9 이상 |
| MetaMask | 브라우저 확장 프로그램 설치 |
| Remix IDE | https://remix.ethereum.org |

---

## 🚀 설치 및 실행

### 1. 저장소 클론

```bash
git clone https://github.com/<your-username>/ballot-dapp.git
cd ballot-dapp
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 서버 실행

```bash
# 일반 실행
npm start

# 개발 모드 (코드 변경 시 자동 재시작)
npm run dev
```

### 4. 브라우저 접속

```
http://localhost:3000
```

---

## 🔧 Remix에서 컨트랙트 배포하기

### Step 1 — Remix IDE 접속

[https://remix.ethereum.org](https://remix.ethereum.org) 에 접속합니다.

### Step 2 — ballot.sol 열기

좌측 파일 탐색기 → `contracts/` → `1_Storage.sol` 옆의 `ballot.sol` 선택  
(없으면 `File` → `Examples` → `Ballot`)

### Step 3 — 컴파일

- 좌측 `Solidity Compiler` 탭 클릭
- `Compile ballot.sol` 버튼 클릭

### Step 4 — 배포 환경 설정

- 좌측 `Deploy & Run Transactions` 탭 클릭
- **Environment**: `Injected Provider - MetaMask` 선택
- MetaMask에서 네트워크를 **Sepolia 테스트넷** (또는 원하는 네트워크)으로 설정

### Step 5 — 제안 이름 입력 후 배포

`Deploy` 버튼 옆 입력창에 bytes32 배열 형식으로 제안 이름 입력:

```
["0x416c696365000000000000000000000000000000000000000000000000000000","0x426f620000000000000000000000000000000000000000000000000000000000","0x436861726c696500000000000000000000000000000000000000000000000000"]
```

> 💡 위 예시는 `Alice`, `Bob`, `Charlie`를 bytes32로 인코딩한 값입니다.  
> 직접 변환하려면 아래 코드를 Remix 콘솔에 실행하세요:
>
> ```javascript
> ethers.utils.formatBytes32String("Alice")
> ```

### Step 6 — 컨트랙트 주소 복사

배포 완료 후 `Deployed Contracts` 섹션에서 주소를 복사합니다.

---

## 🖥️ DApp 사용 방법

| 단계 | 설명 |
|---|---|
| ① 지갑 연결 | `MetaMask 연결` 버튼 클릭 → MetaMask 팝업에서 승인 |
| ② 컨트랙트 로드 | 복사한 컨트랙트 주소 붙여넣기 → `컨트랙트 로드` 클릭 |
| ③ 권한 부여 | 의장 계정으로 투표자 주소 입력 → `권한 부여` 클릭 |
| ④ 투표 | 드롭다운에서 제안 선택 → `투표하기` 클릭 |
| ⑤ 결과 확인 | `결과 새로고침` 클릭 → 각 제안별 득표수 및 현재 선두 확인 |

---

## 🌐 네트워크별 테스트 방법

### Remix VM (로컬, 가스비 없음 — 가장 빠른 테스트)

1. Remix Environment → `Remix VM (Cancun)` 선택
2. MetaMask 없이 배포 가능
3. DApp에서는 MetaMask를 Remix VM과 동일한 계정으로 연결 불가 → **Injected Provider 권장**

### Sepolia 테스트넷 (권장)

1. MetaMask → 네트워크 → `Sepolia` 선택
2. Sepolia ETH 받기: [https://sepoliafaucet.com](https://sepoliafaucet.com)
3. Remix에서 `Injected Provider - MetaMask`로 배포

---

## 🛠️ 기술 스택

| 항목 | 기술 |
|---|---|
| 스마트 컨트랙트 | Solidity ^0.8.x (Remix IDE) |
| 블록체인 연동 | ethers.js v6 (CDN) |
| 웹 서버 | Node.js + Express |
| 지갑 | MetaMask |

---

## 📝 라이선스

MIT