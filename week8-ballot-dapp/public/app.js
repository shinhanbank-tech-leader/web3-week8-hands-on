/* ═══════════════════════════════════════════════════
   app.js — Ballot DApp 클라이언트 (교육용)

   ▶ 방식 전환 방법 (딱 상단 설정 블록만 교체하면 됨)
   
   [MetaMask → 하드코딩]
     1. "MODE: MetaMask" 블록 주석 처리
     2. "MODE: 하드코딩" 블록 주석 해제
     3. PRIVATE_KEY, CONTRACT_ADDRESS 값 입력
═══════════════════════════════════════════════════ */


// ═══════════════════════════════════════════════════
// ▶ MODE 설정 — 여기만 바꾸면 전체 전환됨
// ═══════════════════════════════════════════════════

// ── MODE: MetaMask (현재 활성) ──────────────────────
const USE_METAMASK = true;
// ───────────────────────────────────────────────────

// ── MODE: 하드코딩 (MetaMask 블록 주석 처리 후 해제) ──
// const USE_METAMASK     = false;
// const PRIVATE_KEY      = "0x여기에_메타마스크_개인키_입력";
// const CONTRACT_ADDRESS = "0x여기에_Remix_배포_컨트랙트_주소_입력";
// const RPC_URL          = "https://rpc.sepolia.org";
// ───────────────────────────────────────────────────


// ═══════════════════════════════════════════════════
// ▶ Provider / Signer 초기화 — MODE에 따라 자동 분기
// ═══════════════════════════════════════════════════

const SEPOLIA_CHAIN_ID = 11155111;
let provider, signer, contract, proposalCount = 0;

if (!USE_METAMASK) {
  // [하드코딩] JsonRpcProvider : RPC URL로 노드에 직접 연결
  provider = new ethers.JsonRpcProvider(RPC_URL);

  // [하드코딩] ethers.Wallet : 개인키로 Signer 생성 (MetaMask 불필요)
  signer   = new ethers.Wallet(PRIVATE_KEY, provider);
}
// USE_METAMASK === true 일 때는 connectWallet()에서 초기화


// ─────────────────────────────────────────
// ▶ 공통 헬퍼
// ─────────────────────────────────────────

async function loadABI() {
  const res = await fetch("/ballot.abi.json");
  return res.json();
}

function showStatus(id, msg, type = "info") {
  const el = document.getElementById(id);
  el.className = "status " + type;
  el.textContent = msg;
}


// ─────────────────────────────────────────
// ▶ MetaMask 전용 — Sepolia 네트워크 체크 & 자동 전환
//   하드코딩 방식에서는 호출되지 않음
// ─────────────────────────────────────────

async function ensureSepolia() {
  const network = await provider.getNetwork();
  // [ethers.js] provider.getNetwork() → { name, chainId(BigInt) } 반환

  if (Number(network.chainId) !== SEPOLIA_CHAIN_ID) {
    try {
      await provider.send("wallet_switchEthereumChain", [{ chainId: "0xaa36a7" }]);
      // [ethers.js] provider.send() : MetaMask RPC 직접 호출
      // chainId는 반드시 0x 접두사 붙은 hex 문자열

      provider = new ethers.BrowserProvider(window.ethereum);
      signer   = await provider.getSigner();
      // 네트워크 전환 후 재초기화 필수

    } catch (e) {
      if (e.code === 4902) {
        // MetaMask 에러 4902 : 체인 미등록 → 자동 추가
        await provider.send("wallet_addEthereumChain", [{
          chainId: "0xaa36a7",
          chainName: "Sepolia",
          nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
          rpcUrls: ["https://rpc.sepolia.org"],
          blockExplorerUrls: ["https://sepolia.etherscan.io"]
        }]);
        provider = new ethers.BrowserProvider(window.ethereum);
        signer   = await provider.getSigner();
      } else {
        showStatus("loadStatus", "❌ Sepolia 전환 실패: " + e.message, "err");
        return false;
      }
    }
  }
  return true;
}


// ─────────────────────────────────────────
// ▶ ① 지갑 연결
// ─────────────────────────────────────────

async function connectWallet() {
  try {
    if (USE_METAMASK) {
      // ── MetaMask 방식 ──
      if (!window.ethereum) {
        alert("MetaMask가 설치되어 있지 않습니다.\nhttps://metamask.io");
        return;
      }
      provider = new ethers.BrowserProvider(window.ethereum);
      // [ethers.js] BrowserProvider : window.ethereum(MetaMask)을 Provider로 래핑

      await provider.send("eth_requestAccounts", []);
      // [ethers.js] MetaMask 계정 연결 승인 팝업 요청

      signer = await provider.getSigner();
      // [ethers.js] 현재 MetaMask 선택 계정의 Signer 반환

      await ensureSepolia();
      window.ethereum.on("chainChanged", () => window.location.reload());
      // 네트워크 변경 감지 → 페이지 새로고침 (ethers.js 공식 권장)

    } else {
      // ── 하드코딩 방식 (이미 상단에서 초기화 완료) ──
      // signer = new ethers.Wallet(PRIVATE_KEY, provider) 이미 실행됨
    }

    const addr    = USE_METAMASK ? await signer.getAddress() : signer.address;
    // [MetaMask]  signer.getAddress() : 비동기로 연결 계정 주소 반환
    // [하드코딩]  wallet.address      : 개인키로부터 즉시 계산된 주소 (동기)

    const network = await provider.getNetwork();

    document.getElementById("walletInfo").textContent =
      `지갑: ${addr}\n네트워크: ${network.name} (chainId: ${network.chainId})`;
    document.getElementById("connectBtn").textContent =
      USE_METAMASK ? "✅ MetaMask 연결됨" : "✅ 하드코딩 모드";
    document.getElementById("connectBtn").disabled = true;

  } catch (e) {
    alert("연결 실패: " + e.message);
  }
}


// ─────────────────────────────────────────
// ▶ ② 컨트랙트 로드
// ─────────────────────────────────────────

async function loadContract() {
  if (!signer) { showStatus("loadStatus", "먼저 지갑을 연결하세요.", "err"); return; }

  // 컨트랙트 주소: MetaMask는 입력창에서, 하드코딩은 상수에서 가져옴
  const addr = USE_METAMASK
    ? document.getElementById("contractAddr").value.trim()
    : CONTRACT_ADDRESS;

  if (!ethers.isAddress(addr)) {
    // [ethers.js] ethers.isAddress() : 유효한 이더리움 주소 형식 검사
    showStatus("loadStatus", "올바른 이더리움 주소를 입력하세요.", "err");
    return;
  }

  try {
    showStatus("loadStatus", "로딩 중...", "info");

    if (USE_METAMASK) await ensureSepolia();
    // 하드코딩 방식은 RPC_URL이 이미 Sepolia를 가리키므로 체크 불필요

    const abi = await loadABI();
    contract  = new ethers.Contract(addr, abi, signer);
    // [ethers.js] new ethers.Contract(address, abi, signer)
    // [MetaMask]  signer = MetaMask Signer  → 팝업으로 서명
    // [하드코딩]  signer = ethers.Wallet    → 자동 서명

    // 제안 목록 파악 (이하 두 방식 동일)
    proposalCount = 0;
    const select = document.getElementById("proposalSelect");
    select.innerHTML = '<option value="">-- 제안을 선택하세요 --</option>';

    for (let i = 0; i < 50; i++) {
      try {
        const p    = await contract.proposals(i);
        // [ethers.js] view 함수 → 가스비 없음, 반환: { name: bytes32, voteCount: BigInt }
        const name = ethers.decodeBytes32String(p.name);
        // [ethers.js] bytes32 → UTF-8 문자열 디코딩 (예: 0x416c696365... → "Alice")
        select.innerHTML += `<option value="${i}">[${i}] ${name}</option>`;
        proposalCount++;
      } catch { break; }
    }

    showStatus("loadStatus", `✅ 로드 완료! 제안 ${proposalCount}개 발견.`, "ok");
    await getResults();

  } catch (e) {
    showStatus("loadStatus", "❌ 로드 실패: " + e.message, "err");
  }
}


// ─────────────────────────────────────────
// ▶ ③ 투표 권한 부여 (의장 전용)
// ─────────────────────────────────────────

async function giveRight() {
  if (!contract) { showStatus("giveStatus", "컨트랙트를 먼저 로드하세요.", "err"); return; }

  const addr = document.getElementById("voterAddr").value.trim();
  if (!ethers.isAddress(addr)) {
    showStatus("giveStatus", "올바른 이더리움 주소를 입력하세요.", "err");
    return;
  }

  try {
    showStatus("giveStatus",
      USE_METAMASK ? "트랜잭션 전송 중... (MetaMask 승인 필요)" : "트랜잭션 전송 중...",
      "info"
    );
    // [MetaMask]  : MetaMask 팝업 → 사용자 직접 서명
    // [하드코딩]  : ethers.Wallet이 자동 서명 → 팝업 없음

    const tx = await contract.giveRightToVote(addr);
    // [ethers.js] external 함수 호출 → TransactionResponse 반환
    await tx.wait();
    // [ethers.js] tx.wait() : 블록 채굴 완료까지 대기

    showStatus("giveStatus", `✅ 권한 부여 완료!\nTx: ${tx.hash}`, "ok");
  } catch (e) {
    showStatus("giveStatus", "❌ 실패: " + (e.reason || e.message), "err");
  }
}


// ─────────────────────────────────────────
// ▶ ④ 투표하기
// ─────────────────────────────────────────

async function castVote() {
  if (!contract) { showStatus("voteStatus", "컨트랙트를 먼저 로드하세요.", "err"); return; }

  const idx = document.getElementById("proposalSelect").value;
  if (idx === "") { showStatus("voteStatus", "투표할 제안을 선택하세요.", "err"); return; }

  try {
    showStatus("voteStatus",
      USE_METAMASK ? "트랜잭션 전송 중... (MetaMask 승인 필요)" : "트랜잭션 전송 중...",
      "info"
    );

    const tx = await contract.vote(parseInt(idx));
    // [ethers.js] parseInt() : 문자열 → 정수 (Solidity uint 호환)
    // [MetaMask]  : MetaMask 팝업 서명
    // [하드코딩]  : ethers.Wallet 자동 서명
    await tx.wait();

    showStatus("voteStatus", `✅ 투표 완료!\nTx: ${tx.hash}`, "ok");
    await getResults();
  } catch (e) {
    showStatus("voteStatus", "❌ 실패: " + (e.reason || e.message), "err");
  }
}


// ─────────────────────────────────────────
// ▶ ⑤ 결과 조회 (두 방식 완전히 동일)
// ─────────────────────────────────────────

async function getResults() {
  if (!contract) return;

  const listEl = document.getElementById("proposalList");
  listEl.innerHTML = "";

  for (let i = 0; i < proposalCount; i++) {
    const p     = await contract.proposals(i);
    // view 함수 → 가스비 없이 블록체인 직접 읽기
    const name  = ethers.decodeBytes32String(p.name);
    const votes = p.voteCount.toString();
    // p.voteCount → BigInt 타입 → .toString() 으로 변환 필수

    const row = document.createElement("div");
    row.className = "proposal-row";
    row.innerHTML = `<span>${name}</span><span class="badge">🗳 ${votes}표</span>`;
    listEl.appendChild(row);
  }

  try {
    const winnerBytes = await contract.winnerName();
    // external view → bytes32 반환, 가스비 없음
    const winnerName  = ethers.decodeBytes32String(winnerBytes);

    document.getElementById("winnerBox").innerHTML =
      `<div class="winner-box">🏆 현재 선두: <strong>${winnerName}</strong></div>`;
  } catch {}
}