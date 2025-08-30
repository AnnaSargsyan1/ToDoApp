export function ToDoItem({ todo: { id, text, completed }, onDelete, onToggle }) {
    console.log()
    return <>
        <div className={`item ${completed ? "completed" : ""}`}>
            <p>{text}</p>
            <div className="buttons">
                <button className="delete" onClick={() => onDelete(id)}>Delete</button>
                <button className={completed ? "done" : ""} onClick={() => onToggle(id)}>{completed ? "Cancel" : "Complete"}</button>
            </div>
        </div>
    </>
}