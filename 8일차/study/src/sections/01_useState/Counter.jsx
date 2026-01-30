import { useState } from "react";

// Counter.jsx
function Counter() {
    /**
     * useState는 "렌더 사이에 유지되는 값"을 만든다.
     * 값이 바뀌면 React는 컴포넌트 함수를 다시 실행한다.
     */
    const [count, setCount] = useState(0);

    return (
        <section>
            <h2>1. useState</h2>
            {/* JSX 안에서는 state 값을 바로 출력할 수 있다. */}
            <p>현재 값: {count}</p>
            {/* 
                setState는 값을 바꾸는것도 맞지만,
                "다음 렌더를 예약"하는 함수다.
            */}
            <button
                onClick={() => setCount(count + 1)}
            >
                +1
            </button>
            {/* 이전 값을 기준으로 업데이트 할 때는
                함수형 업데이트가 더 안전하다.
            */}
            <button
                onClick={()=> setCount((before) => before - 1)}
            >
                -1
            </button>

            {/* 
                왜 기존 
                let a = 1;
                a = 1;
                이런식으로 그냥 변수로 사용 안하냐?
                
                1. 일반 변수는 리렌더 시 초기화
                2. useState는 렌더 사이 값을 기억함.
            */}
        </section>
    )
}

export default Counter;