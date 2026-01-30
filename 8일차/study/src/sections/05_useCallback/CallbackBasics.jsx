// 05_useCallback/CallbackBasics.jsx

import { useCallback, useMemo, useState, memo } from "react";

/**
 * useCallback, useMemo
 * 둘 다 성능 최적화용 hooks
 * 기능을 만들기 위한 훅이 아니라,
 * 이미 잘 작동하는 코드를 더 효율적으로 만들 때 쓰는 도구.
 * 
 * 저장하는 것
 * useCallback -> 함수 저장 -> 함수 재생성 방지
 * useMemo -> 값(계산 결과) -> 비싼 계산 캐싱
 */

function slowCalc(num) {
    console.log('무거운 계산 실행');
    const start = performance.now();
    let result = 0;
    for (let i = 0; i < 100000000; i++) { 
        result += i % 10;
    }
    const end = performance.now();
    console.log('계산 시간:', (end - start).toFixed(0));
    return num * 2;
}

const Child = memo(
    function Child({ onClick }) {
        console.log('Child 렌더됨.');
        return (
            <button onClick={onClick}>자식 버튼</button>
        )
    }
)

function CallbackBasics() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    // const result = slowCalc(count);
    /**
     * React는 상태가 바뀌면 전체 함수가 다시 실행된다.
     * 그래서 원래 위에 계산도 매번 다시 실행된다.
     * 
     * 아래 useMemo는 이 계산 결과를 "기억해두고",
     * 필요한 순간에만 다시 계산하게 만든다.
     */
    const result = useMemo(() => slowCalc(count), [count]);

    // useCallback은 함수 재생성을 막는다.
    const handleClick = useCallback(() => {
        setCount(before => before + 1);
    }, []);

    return (
        <section>
            <h2>5. useCallback & useMemo</h2>
            <p>{ result }</p>
            <button onClick={() => setCount(count + 1)}>증가</button>
            <input onChange={(e) => setText(e.target.value)}></input>
            <Child onClick={handleClick}></Child>
        </section>
    )
}

export default CallbackBasics;