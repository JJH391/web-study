function TodoItem({ todo, onToggle, onDelete }) {
    return (
      <li>
        <span 
          onClick={() => onToggle(todo.id)}
          style={{ 
            cursor: "pointer",
            textDecoration: todo.done ? "line-through" : "none",
            color: todo.done ? "gray" : "black",
            marginRight: "10px"
          }}
        >
          {todo.text}
        </span>
        <button onClick={() => onDelete(todo.id)}>삭제</button>
      </li>
    );
  }
  
  export default TodoItem;