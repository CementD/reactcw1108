import { useState } from "react";
import "./FitnessClub.css"

export default function TrainerSearch({ onSearchChange }) {
    const [searchText, setSearchText] = useState("");
    const [searchBy, setSearchBy] = useState("name");

    function handleSearchChange(text, field) {
        setSearchText(text);
        onSearchChange(text, field || searchBy);
    }

    function handleFieldChange(field) {
        setSearchBy(field);
        onSearchChange(searchText, field);
    }

    return (
        <div className="trainer-search">
            <label>Search by:</label>
            <select value={searchBy} onChange={(e) => handleFieldChange(e.target.value)}>
                <option value="name">Name</option>
                <option value="phone">Phone</option>
                <option value="specs">Specialization</option>
            </select>
            <input
                type="text"
                value={searchText}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search..."
            />
        </div>
    );
}
