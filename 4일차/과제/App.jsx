import { useState } from 'react'
import './App.css'
import StepCounter from './assets/StepCounter';
import ObjectState from './ObjectState';
import TodoInput from './TodoInput';
import TodoItem from './TodoItem';

function App() {
  const [count, setCount] = useState(0)
  const [items, setItems] = useState([]);
  const [text, setText] = useState('');

  // TODO: To-do App 로직
  const [todos, setTodos] = useState([]);

  const addTodo = (content) => {
    const newTodo = { id: Date.now(), text: content, done: false };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  function increase(step = 1) {
    setCount(count + step);
  }

  function decrease(step = 1) {
    setCount(count - step);
  }

  function addItem() {
    if (text === '') return;
    setItems([...items, text]);
    setText('');
  }

  function removeItem(index) {
    setItems(
      items.filter((_, i) => i !== index)
    )
  }

  return (
    <>
      <section>
        <h2>Counter</h2>
        <p>{count}</p>
        <button onClick={increase}>증가</button>
        <button onClick={decrease}>감소</button>
      </section>

      <section>
        <h2>List</h2>
        <input value={text} onChange={e => setText(e.target.value)} />
        <button onClick={addItem}>추가</button>
        <ul>
          {items.map((item, index) =>
            <li key={index}>
              {item}
              <button onClick={() => removeItem(index)}>삭제</button>
            </li>)}
        </ul>
      </section>
    
      <section>
        <h1>To-do App</h1>
        <TodoInput onAdd={addTodo} />

        <div>
          <h3>진행 중</h3>
          <ul>
            {todos.filter(todo => !todo.done).map(todo => (
              <TodoItem 
                key={todo.id} 
                todo={todo} 
                onToggle={toggleTodo} 
                onDelete={deleteTodo} 
              />
            ))}
          </ul>
        </div>

        <div>
          <h3>완료됨</h3>
          <ul>
            {todos.filter(todo => todo.done).map(todo => (
              <TodoItem 
                key={todo.id} 
                todo={todo} 
                onToggle={toggleTodo} 
                onDelete={deleteTodo} 
              />
            ))}
          </ul>
        </div>
      </section>

      <StepCounter
        value={count}
        onIncrease={increase}
        onDecrease={decrease}
        step={5}
      />
      <ObjectState/>
    </>
  )
}

export default App