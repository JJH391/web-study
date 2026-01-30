/* =====================================================
   JS Mini Practice — Light Version
   목적:
   - DOM 없이 JS 데이터 사고 연습
===================================================== */

/* =====================================================
   🟢 Practice 1 — 데이터 모양 바꾸기 (map, 구조분해)
===================================================== */

const users = [
    { id: 1, name: "민수", age: 18 },
    { id: 2, name: "지영", age: 17 },
  ];
  
  // 1. 구조 분해 할당을 사용하여 필요한 속성만 추출해 객체 반환
  const simpleUsers = users.map(({ name, age }) => ({ name, age }));
  
  // 2. 전개 연산자(...user)를 사용하여 기존 속성을 유지한 채 age만 덮어쓰기
  const nextYearUsers = users.map((user) => ({ ...user, age: user.age + 1 }));
  
  /* =====================================================
     🟢 Practice 2 — 필터링 감각 (filter)
  ===================================================== */
  
  const scores = [45, 72, 88, 91, 60];
  
  // 1. 70점 이상 필터링
  const over70 = scores.filter((score) => score >= 70);
  
  // 2. 90점 이상 필터링
  const over90 = scores.filter((score) => score >= 90);
  
  /* =====================================================
     🟢 Practice 3 — 불변성 맛보기 (spread)
  ===================================================== */
  
  const user = { name: "민수", age: 18 };
  
  // 1. 기존 user를 펼치고 age만 19로 덮어쓰기
  const updatedAgeUser = { ...user, age: 19 };
  
  // 2. 기존 user를 펼치고 name만 변경하기
  const updatedNameUser = { ...user, name: "철수" };
  
  /* =====================================================
     🟢 Practice 4 — 상태(State) 업데이트 감각
  ===================================================== */
  
  let state = { count: 0 };
  
  // 1. 불변성을 지키며 count 증가
  const nextState = { ...state, count: state.count + 1 };
  
  // 2. 불변성을 지키며 count 감소
  const prevState = { ...state, count: state.count - 1 };
  
  /* =====================================================
     🟢 Practice 5 — 규칙 함수 만들기
  ===================================================== */
  
  function getGrade(score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    return "C";
  }
  
  /* =====================================================
     🟢 Practice 6 — 데이터 중심 사고
  ===================================================== */
  
  const cart = [
    { name: "노트북", price: 1200000 },
    { name: "마우스", price: 30000 },
  ];
  
  // 1. reduce를 활용하여 합계 구하기 (누적값 초기화 0 필수)
  const totalPrice = cart.reduce((acc, cur) => acc + cur.price, 0);
  
  // 2. map을 활용하여 가격만 추출
  const priceList = cart.map((item) => item.price);
  
  // 3. filter를 활용하여 고가 상품 추출
  const expensiveItems = cart.filter((item) => item.price >= 100000);
  
  /* =====================================================
     🎯 확인 방법
  ===================================================== */
  console.log("--- P1 ---");
  console.log(simpleUsers);
  console.log(nextYearUsers);
  
  console.log("--- P2 ---");
  console.log(over70);
  console.log(over90);
  
  console.log("--- P3 ---");
  console.log(updatedAgeUser);
  console.log(updatedNameUser);
  console.log(user); // 원본이 변하지 않았는지 확인
  
  console.log("--- P4 ---");
  console.log(nextState);
  console.log(prevState);
  
  console.log("--- P5 ---");
  console.log(getGrade(95));
  console.log(getGrade(82));
  console.log(getGrade(70));
  
  console.log("--- P6 ---");
  console.log(`총액: ${totalPrice}`);
  console.log(priceList);
  console.log(expensiveItems);