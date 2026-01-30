import { useState } from 'react'
import './App.css'

function Item({ name }) {
  return <li>{ name }</li>
}

function App() {
  const [count, setCount] = useState(0)
  const items = ['사과', '바나나', '딸기']

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    setCount(count - 1);
  }

  return (
    <div>
      {
        items.map((item) => <Item key={item} name={item} ></Item>)
      }
     <h2>count: {count}</h2>
     <button onClick={increase}>증가</button>
     <button onClick={decrease}>감소</button>
    </div>
  )
}

export default App
