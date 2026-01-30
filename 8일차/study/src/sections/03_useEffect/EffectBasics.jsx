// 03_useEffect/EffectBasics.jsx

import { useEffect, useState } from "react";

function EffectBasics() {
    const [count, setCount] = useState(0);
    
    // useEffect는 "렌더링 결과가 화면에 반영된 후" 실행이 된다.
    useEffect(() => {
        console.log('useEffect:', count);
    }, [count]); // count가 바뀔 때 실행

    useEffect(() => {
        console.log('useEffect 1회 실행');
    }, []); // 최초 1회

    /**
     * useEffect 사용처
     * - API 요청
     * - localStorage 저장
     * - DOM 접근
     * - 타이머 설정 등
     */
    return (
        <section>
            <h2>3. useEffect</h2>
            <p>count의 값이 바뀔 때 마다 console이 출력</p>
            <button onClick={() => setCount(before => before + 1)}>증가</button>
            <p>{ count }</p>
        </section>
    )
}

export default EffectBasics;