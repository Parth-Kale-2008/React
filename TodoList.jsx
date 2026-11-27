
import { useState } from "react";

export default function TodoList() {
    let [todos, setTodos] = useState(["sample Task"]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        setTodos([...todos, newTodo]);
        setNewTodo("");
    };

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    return (
        <div>
            <input
                placeholder="Add a Task"
                value={newTodo}
                onChange={updateTodoValue}
            />

            <button onClick={addNewTask}>
                ADD Task
            </button>

            <hr />

            <h4>Tasks To Do</h4>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>{todo}</li>
                ))}
            </ul>
        </div>
    );
}
