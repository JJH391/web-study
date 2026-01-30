// 02_renderFlow/RenderTest.jsx

import { useState } from "react";

function RenderTest() {
    const [count, setCount] = useState(0);

    console.log("컴포넌트 함수 실행됨");

    /**
     * 버튼 클릭 -> setState 실행 -> 함수(컴포넌트) 재실행 -> JSX 재계산
     * React는 "DOM 수정"이 아니라 "UI 재계산" 
     */
    return (
        <section>
            <h2>2. 렌더링 흐름 테스트</h2>
            <p>콘솔을 열고 버튼을 누르고 확인</p>
            <button
                onClick={() => setCount(count+1)}
            >
                증가
            </button>
            <p>count: { count }</p>
        </section>
    )
}

export default RenderTest;