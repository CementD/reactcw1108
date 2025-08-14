import { useEffect, useState } from "react";
import "./FitnessClub.css";

export default function TrainerForm({onSend, editData}) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [selectedSpecs, setSelectedSpecs] = useState([]);
    const [btnText, setBtnText] = useState("Add Trainer")

    useEffect(() => {
        if (editData) {
            setName(editData.name || "");
            setPhone(editData.phone || "");
            setSelectedSpecs(editData.selectedSpecs || []);
            setBtnText("Save");
        }
        else {
            setBtnText("Add Trainer");
        }
    }, [editData])

    const allSpecs = [
        "Personal Trainer",
        "Yoga Instructor",
        "Zumba Instructor",
        "Fly Yoga Instructor"
    ];

    function toggleSpecs(spec) {
        let t = [];
        let found = false;

        for (let i = 0; i < selectedSpecs.length; i++) {
            if (selectedSpecs[i] !== spec) {
                t.push(selectedSpecs[i]);
            }
            else {
                found = true;
            }
        }
        if (!found) {
            t.push(spec);
        }

        setSelectedSpecs(t);
    } 

    const handleSubmit = (e) => {
        e.preventDefault();
        let data = {
            name: name,
            phone: phone,
            selectedSpecs: selectedSpecs
        }
        onSend(data);
        setName("");
        setPhone("");
        setSelectedSpecs([]);
    }

    return (
        <form className="trainer-form" onSubmit={handleSubmit}>
            <label>Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

            <label>Phone:</label>
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} required />

            <div className="specs-choice">
                <p>Specializations:</p>
                {allSpecs.map((spec, i) => (
                    <label key={i}>
                        <input
                            type="checkbox"
                            checked={selectedSpecs.includes(spec)}
                            onChange={() => toggleSpecs(spec)}
                        />
                        {spec}
                    </label>
                ))}
            </div>

            <button type="submit">{btnText}</button>
        </form>
    );
}