import { useState } from "react"

export function AddToDo({ onAdd }) {
    const [text, setText] = useState("");
    const [error, setError] = useState("");
    const handleSave = () => {
        if (!text.trim()) {
            return setError("Please fill the text");
        }
        setError("");
        setText("");
        onAdd(text);
    }
    return <div className="add">
        {error && <p style={{color: "red"}}>{error}</p>}
        <input type="text" name="todo" placeholder="Enter a to do" value={text} onChange={e => setText(e.target.value)}/>
        <button onClick={() => handleSave()}>Save</button>
    </div>
}