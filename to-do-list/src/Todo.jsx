import { useState } from "react";
export default function Todo(){
    let [todos , setTodos] = useState(["sample Task"]);
    let [newTodo , setNewTodo] = useState("");
    let addNewTask = () => {
        setTodos([ ...todos, newTodo])
        setNewTodo("");
    };
    let updateTodoValue = (event)=> {
        setNewTodo(event.target.value);
    };

    return(
        <div>
            <input placeholder="add a task" value={newTodo} onChange={updateTodoValue}></input> 
            <br />
            <button onClick={addNewTask}>Add Task</button>
            <br /><br /><br /><br /><br />

            <hr />
            <h4>Todo List</h4>
            <ul>
                {
                    todos.map((todo) => (
                        <li>{todo}</li>
                    ))
                }
            </ul>
        </div>
    )
}