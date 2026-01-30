const http = require("http");

const server = http.createServer((req, res) => {
    // 한글 출력을 위한 헤더 설정
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });

    // 문제 2: URL별 분기 처리
    if (req.url === "/") {
        // 문제 1 & 2 (Home)
        res.end("Home page (Hello Node!)");
    } else if (req.url === "/about") {
        // 문제 2 (About)
        res.end("About page");
    } else {
        // 문제 2 (기타 경로)
        res.statusCode = 404;
        res.end("Not found");
    }
});

server.listen(3000, () => {
    console.log("HTTP Server running at http://localhost:3000");
});