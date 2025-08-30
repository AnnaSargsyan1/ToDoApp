import { useState } from "react";
import { AddToDo } from "./AddToDo";
import { List } from "./List";
import { ToDoFilter } from "./ToDoFilter";

export function ToDoList() {
    const [todos, setTodos] = useState([
        { id: 101, text: "Read a book", completed: false},
        { id: 102, text: "Do homework", completed: true},
        { id: 103, text: "Do workout", completed: false},
        { id: 104, text: "Take a walk", completed: true},
        { id: 105, text: "Listen to music", completed: false},
        { id: 106, text: "Watch a movie", completed: false},

    ]);
    const [filter, setFilter] = useState("all");
    const handleAdd = text => {
        setTodos([...todos, {id: Number(Date.now()), text, completed: false}]);
    }
    const handleDelete = id => {
        setTodos(todos.filter(todo => todo.id !== id));
    }
    const handleToggle = id => {
        const todo = todos.find(todo => todo.id === id);
        if (!todo) {
            return;
        }
        todo.completed = !todo.completed;
        setTodos([...todos]);
    }
    const handleFilter = filter => {
        setFilter(filter.toLowerCase());
    }
    return <main>
        <h2>To Do List</h2>
        <AddToDo onAdd={handleAdd}/>
        <hr />
        <ToDoFilter onFilter={handleFilter} />
        <List todos={todos} filter={filter} onDelete={handleDelete} onToggle={handleToggle} />
    </main>
}