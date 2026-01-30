import { useEffect, useRef, useState } from "react";

/*
🎯 목표:
아래 요구사항을 만족하는 컴포넌트를 완성하세요.

기능:
1. 입력창에 이름을 입력하고 [추가] 버튼을 누르면
   아래 목록에 이름이 추가된다.
2. 목록은 새로고침해도 유지되어야 한다. (localStorage)
3. 추가 버튼을 누르면 입력창이 자동으로 포커스된다. (useRef)
4. 현재 이름 개수를 화면에 표시한다.
5. 빈 문자열은 추가되지 않도록 막는다.

힌트:
- useState → 목록 상태 관리
- useEffect → localStorage 저장/불러오기
- useRef → input focus
*/

export default function Practice() {
  // TODO 1: 이름 목록 상태 만들기
  // const [names, setNames] = useState([]);

  // TODO 2: input 참조 만들기
  // const inputRef = useRef(null);

  // TODO 3: 마운트 시 localStorage에서 불러오기
  // useEffect(() => {}, []);

  // TODO 4: names가 바뀔 때마다 localStorage에 저장
  // useEffect(() => {}, [names]);

  // TODO 5: 추가 함수 만들기
  // function handleAdd() {}

  return (
    <section>
      <h2>🔥 최종 실습</h2>

      <input
        // ref={inputRef}
        placeholder="이름 입력"
      />
      <button>추가</button>

      <p>총 인원: ?명</p>

      <ul>
        {/* names.map(...) */}
      </ul>
    </section>
  );
}