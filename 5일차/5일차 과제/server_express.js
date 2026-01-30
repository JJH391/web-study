const express = require("express");
const app = express();

// 문제 4: 현재 시간 JSON 응답
app.get("/time", (req, res) => {
    const now = new Date();
    res.json({ time: now.toLocaleString() });
});

// 문제 5: 랜덤 숫자 API
app.get("/random", (req, res) => {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    res.json({ number: randomNumber });
});

app.listen(3000, () => {
    console.log("Express Server running on http://localhost:3000");
});