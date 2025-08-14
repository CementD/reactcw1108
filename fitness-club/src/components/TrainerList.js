import { useState } from "react"
import "./FitnessClub.css"

export default function TrainerList({trainers, onEdit, onDelete}) {
    const [sortType, setSortType] = useState("A-Z");

    if (trainers.length === 0) {
        return <p>No trainer</p>
    }

    let sortedTrainers = trainers.map((t, idx) => ({ ...t, _id: idx }));

    if (sortType === "A-Z") {
        sortedTrainers.sort((a, b) => a.name.localeCompare(b.name));
    }
    else if (sortType === "Z-A") {
        sortedTrainers.sort((a, b) => b.name.localeCompare(a.name));
    }
    else if (sortType === "most-specs") {
        sortedTrainers.sort((a, b) => b.selectedSpecs.length - a.selectedSpecs.length);
    }
    else if (sortType === "least-specs") {
        sortedTrainers.sort((a, b) => a.selectedSpecs.length - b.selectedSpecs.length);
    }


    return (
        <div className="trainer-list">
            <h3>Trainer List</h3>
            <label>Sort: </label>
            <select value={sortType} onChange={(e) => setSortType(e.target.value)}>
                <option value="A-Z">Alphabet (A-Z)</option>
                <option value="Z-A">Alphabet (Z-A)</option>
                <option value="most-specs">Most specs</option>
                <option value="least-specs">Least specs</option>
            </select>

            {sortedTrainers.map((t) => (
                <div className="trainer-card" key={t._id}>
                    <p><strong>{t.name}</strong></p>
                    <p>{t.phone}</p>
                    <p>{t.selectedSpecs.join(", ")}</p>
                    <button onClick={() => onEdit(t._id)}>Edit</button>
                    <button onClick={() => onDelete(t._id)}>Delete</button>
                </div>
            ))}
        </div>
    );
}