/*
    Node.js는 브라우저가 아니라
    터미널에서 Javascript 파일을 실행하는 도구
*/

console.log("hello");
/*
    JS지만 브라우저 아님
    실행 결과가 터미널에 출력됨.
*/

// Node에 기본으로 들어있는 http 모듈 불러오기
const http = require('http');

// 서버 생성
// req = 요청 정보
// res = 응답 보내는 객체
const server = http.createServer((req, res) => {
    // 요청이 왔을 때 보낼 응답 작성
    // res.end('Hello Node');

    // 요청 URL에 따라 다른 응답을 주기
    // req.url -> 요청한 주소 확인
    if (requrl === '/') {
        res.end('Home page');
    } else if (req.url === '/about') {
        res.end('About page');
    }
    /*
        하나의 서버에서 여러 주소 처리 가능
        URL = 기능 구분자
    */
});

// 3000번 포트에서 서버 실행
server.listen(3000, () => {
    console.log('서버 실행');
});

/*
    서버 = 요청 받고 응답하는 프로그램
    포트 = 프로그램 문 번호
    localhost = 내 컴퓨터
*/