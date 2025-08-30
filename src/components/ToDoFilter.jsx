import { useState } from "react";
export function ToDoFilter({ onFilter }) {
    const filters = ["All", "Active", "Completed"];
    const [currentFilter, setCurrentFilter] = useState("All");
    const handleFilter = filter => {
        setCurrentFilter(filter);
        onFilter(filter);
    }
    return <div className="filters">
        {
            filters.map(filter => <button key={filter} className={currentFilter === filter ? "current" : ""} onClick={() => handleFilter(filter)}>{filter}</button>)
        }
    </div>
}