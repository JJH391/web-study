// 04_useRef/RefBasics.jsx

import { useRef } from "react";

function RefBasics() {
    // useRef는 값이 바뀌어도 리렌더를 발생시키지 않는다.

    /**
     * useRef는 값이 바뀌어도 리렌더링을 일으키지 않는 저장 공간이자,
     * DOM 요소에 직접 접근하기 위한 통로다.
     */
    const inputRef = useRef(null);
    /**
     * 사용처
     * 1. DOM 요소 접근
     * 2. 렌더링과 무관한 값 저장
     * 3. 이전 상태 값 기억하기
     */
    const countRef = useRef(0);
    // countRef가 수정이 되도 리렌더가 일어나지 않기 때문에 실행이 안됨.
    console.log("countRef",countRef.current);
    return (
        <section>
            <h2>4. useRef</h2>
            <input ref={inputRef} placeholder="여기에 입력" />
            <button
                onClick={() => {
                    inputRef.current.focus();
                    countRef.current++;

                    console.log(countRef.current);
                }}
            >
                포커스 주기
            </button>
        </section>
    )
}

export default RefBasics;