const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// public 폴더를 정적 파일 서빙 디렉토리로 설정
app.use(express.static(path.join(__dirname, "public")));

// 루트 요청 시 index.html 반환
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`✅ Ballot DApp 서버 실행 중: http://localhost:${PORT}`);
});