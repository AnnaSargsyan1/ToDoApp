import { ToDoItem } from "./ToDoItem";

export function List({ todos, filter, onDelete, onToggle }) {
    let filtered = [];
    switch(filter) {
        case "active":
        case "completed":
            filtered = todos.filter(todo => todo.completed === (filter === "completed"));
            break;
        default:
            filtered = [...todos];
    }
    return <div className="list">
        {
            filtered.map(todo => 
                <ToDoItem 
                    key={todo.id} 
                    todo={todo} 
                    onDelete={onDelete} 
                    onToggle={onToggle}
                />
            )
        }
    </div>
}