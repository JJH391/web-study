// TodoList.jsx

import TodoItem from "./TodoItem";
/*
    @props

    @title
    @todo
    @onToggle
    @onRemove
*/

function TodoList({
    title,
    todo,
    onToggle,
    onRemove
}) {

    return (
        <section>
            <h2>완료된 Todo</h2>
            <ul>
                {
                    todos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onToggle={() => onToggle(todo.id)}
                            onRemove={() => onRemove(todo.id)}
                        />
                    ))
                }
                
            </ul>
        </section>
    )
}

export default TodoList;