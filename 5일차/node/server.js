// server.js
// express 라이브러리
const express = require('express');

// 파일 경로 안전하게 만들기 위한 Node 기본 모듈
const path = require('path');

// 서버 프로그램 생성
const app = express();

app.get('/', (req, res) => {
    res.end('Hello');
});

app.get("/hello", (req, res) => {
    res.end('Hello express');
});

app.get('/time', (req, res) => {
    res.json({
        time: "10:10",
    });
});

app.get('/hi', (req, res) => {
    // __dirname -> 현재 이 파일(server.js) 파일이 있는 폴더 경로
    // path.join -> 운영 체제에 맞게 경로를 안전하게 합쳐줌
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
});
/*
    이게 전통적인 웹 서버 방식 -> 웹 페이지 자체를 서버가 보냄.

    정적 파일(html, css, txt, image)
*/
app.use(express.static("public"));
/*
    localhost:3000/정적 파일 명
    으로 이 정적 파일들을 자동 서빙해주는 기능

    요청 주소와 파일 이름이 같으면 자동으로 파일을 찾아서 보내줄 수 있음.
*/

/*
    /time 주소로 요청이 오면
    이 함수 실행해서
    res로 응답 보내라.
*/

/*
    req (request = 요청 정보)
    - 요청한 정보 (req.url)
    - 요청한 주소의 쿼리 값 (req.query)
    - req.body 데이터
    res (response = 응답 보내기)
    - res.send() -> 문자열/html
    - res.json() -> json 데이터
    - res.end() -> 응답 종료
*/

app.listen(3000, () => {
    console.log("서버 실행");
});

/*
    서버 실행 흐름 요약

    1. node server.js
    2. app.listen() 실행됨
    3. 서버 켜짐
    4. 브라우저 요청
    5. app.get(...) 매칭
    6. 콜백 실행
    7. res를 통해 응답
*/