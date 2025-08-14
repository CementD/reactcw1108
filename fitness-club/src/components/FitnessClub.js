import { useState, useEffect } from "react";
import TrainerForm from "./TrainerForm";
import TrainerList from "./TrainerList";
import TrainerSearch from "./TrainerSearch";

export default function FitnessClub() {
    const [allTrainers, setAllTrainers] = useState([]);
    const [filteredTrainers, setFilteredTrainers] = useState([]);
    const [currentTrainer, setCurrentTrainer] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [searchBy, setSearchBy] = useState("name");

    useEffect(() => {
        if (searchText.trim() === "") {
            setFilteredTrainers(allTrainers);
        } 
        else {
            const lower = searchText.toLowerCase();
            let results = [];
            for (let i = 0; i < allTrainers.length; i++) {
                let t = allTrainers[i];
                if (searchBy === "name" && t.name.toLowerCase().includes(lower)) {
                    results.push(t);
                } 
                else if (searchBy === "phone" && t.phone.toLowerCase().includes(lower)) {
                    results.push(t);
                } 
                else if (searchBy === "specs") {
                    for (let j = 0; j < t.selectedSpecs.length; j++) {
                        if (t.selectedSpecs[j].toLowerCase().includes(lower)) {
                            results.push(t);
                            break;
                        }
                    }
                }
            }
            setFilteredTrainers(results);
        }
    }, [searchText, searchBy, allTrainers]);

    function handleSend(data) {
        let newList = [];
        if (currentTrainer !== null) {
            for (let i = 0; i < allTrainers.length; i++) {
                if (i === currentTrainer) {
                    newList.push(data);
                } 
                else {
                    newList.push(allTrainers[i]);
                }
            }
            setAllTrainers(newList);
            setCurrentTrainer(null);
        } 
        else {
            for (let i = 0; i < allTrainers.length; i++) {
                newList.push(allTrainers[i]);
            }
            newList.push(data);
            setAllTrainers(newList);
        }
    }

    function handleEdit(index) {
        setCurrentTrainer(index);
    }

    function handleDelete(index) {
        let newList = [];
        for (let i = 0; i < allTrainers.length; i++) {
            if (i !== index) {
                newList.push(allTrainers[i]);
            }
        }
        setAllTrainers(newList);
        if (index === currentTrainer) {
            setCurrentTrainer(null);
        }
    }

    function handleSearchChange(text, field) {
        setSearchText(text);
        setSearchBy(field);
    }

    return (
        <>
            <h2>Fitness Club</h2>
            <TrainerSearch onSearchChange={handleSearchChange} />
            <TrainerForm
                onSend={handleSend}
                editData={currentTrainer !== null ? allTrainers[currentTrainer] : null}
            />
            <TrainerList
                trainers={filteredTrainers}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </>
    );
}
