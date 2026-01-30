const nums = [1, 2, 3, 4, 5];

// 1. 짝수만 가진 새 배열 만들기
// 조건에 맞는 것만 남긴다.
const evens = nums.filter(n => n % 2 === 0);

// 2. 모든 숫자를 제곱한 새 배열 만들기
// 형태를 바꾼다.
const squares = nums.map(n => n * n);

// 3. 모든 숫자의 합 구하기
// 여러 개 -> 하나로 줄인다.
const sum = nums.reduce((acc, cur) => acc + cur, 0);

//array.reduce(func, init)
/*
    .reduce의 매개 함수의 첫번째 인자로는 리턴 값이 계속 첫번째로 들어옴.
    .reduce의 매개 함수의 두번째 인자로는 배열의 값이 순차적으로 들어옴.
    .reduce의 두번째 인자는 초기 값
*/

/*
    상태(State) 업데이트 구조
*/
let state = {
    count: 0,
}
// 1. count를 1 증가시키는 함수
function increase(state) {
    return {
        ...state,
        count: state.count + 1,
    };
}
// 2. count를 1 감소시키는 함수
function decrease(state) {
    return {
        ...state,
        count: state.count - 1,
    };
}
// 3. count를 0으로 만드는 함수
function reset(state) {
    return {
        ...state,
        count: 0,
    };
}
// 4. 기존 state를 직접 수정하지 않음
state = increase(state); // +1 증가
state = decrease(state); // -1 감소
state = reset(state); // 초기화

/*
    불변성: 기존 state를 직접 수정하지 않음
    함수 역할: 상태를 어떻게 바꾸는지만 담당
    반환 값: 항상 새 객체 반환
*/

/*
    좋은 함수 구조 만들기
    1. 한 가지 일만 하기
    2. 입력 -> 출력이 명확
    3. 테스트가 쉬워야 한다.
*/

let player = {
    hp: 100,
    mp: 50,
}

// 1. attack -> hp -10
function attack(player) {
    return {
        ...player,
        hp: player.hp - 10,
    }
}
// 2. heal -> hp +15(최대 100)
function heal(player) {
    return {
        ...player,
        hp: Math.min(player.hp + 15, 100),
    }
}
// 3.userSkill -> mp -20 (0이거나 20미만이면 변화 없음)
function userSkill(player) {
    if (player.mp < 20) return player;
    return {
        ...player,
        mp: player.mp - 20,
    };
}

/*
    조건 처리: 함수 내부에서 책임지고 처리
    입력 -> 출력: 항상 객체 -> 새 객체
    안정성: 음수 / 최대 값 제한 처리
*/

const cart = [
    { name: '키보드', price: 1200, qty: 2 },
    { name: '마우스', price: 2500, qty: 1 }
];

/*
    reduce는 누적 계산에 최적
*/
// 1. 전체 수량 구하기
const totalQty = cart.reduce((sum, item) => {
    return sum + item.qty
 }, 0);
// 2. 전체 가격 구하기
const totalPrice = cart.reduce((sum, item) => {
    return sum + (item.price * item.qty)
}, 0);