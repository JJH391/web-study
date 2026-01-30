/**
 * React는 화면을 직접 조작하는 기술이 아니라.
 * 상태(State)가 바뀌면 UI를 다시 계산하는 시스템
 * 
 *  Hooks는 이 흐름을 제어하는 도구 
 * - hooks는 useState 같은 앞에 use가 붙어있음
 */

import Counter from "./sections/01_useState/Counter"
import RenderTest from "./sections/02_renderFlow/RenderTest"
import EffectBasics from "./sections/03_useEffect/EffectBasics"
import RefBasics from "./sections/04_useRef/RefBasics"
import CallbackBasics from "./sections/05_useCallback/CallbackBasics"

function App() {

  return (
    <div style={{ padding: 24 }}>
      {/* 1. useState */}
      <Counter></Counter>
      <RenderTest></RenderTest>
      <EffectBasics></EffectBasics>
      <RefBasics></RefBasics>
      <CallbackBasics></CallbackBasics>
    </div>
  )
}

export default App