import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddTherapySession() {

    const { childId } = useParams();
    const navigate = useNavigate();

    const therapistId = localStorage.getItem("therapistId");

    const [session, setSession] = useState({
        sessionDate: "",
        therapyType: "",
        duration: "",
        notes: ""
    });

    const handleChange = (e) => {
        setSession({
            ...session,
            [e.target.name]: e.target.value
        });
    };

    const saveSession = (e) => {

        e.preventDefault();

        const token = localStorage.getItem("token");

        fetch(`http://localhost:8080/api/v1/therapy-session/add/${childId}/${therapistId}`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },

            body: JSON.stringify(session)

        })
        .then(res => res.json())
        .then(data => {

            alert(data.message);

            if (data.message === "Therapy Session Added Successfully") {
                navigate("/therapist/children");
            }

        })
        .catch(error => console.log(error));

    };

    return (

        <div className="container mt-4">

            <h2 className="text-center">Add Therapy Session</h2>

            <form onSubmit={saveSession}>

                <div className="mb-3">
                    <label>Session Date</label>
                    <input
                        type="date"
                        name="sessionDate"
                        className="form-control"
                        value={session.sessionDate}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Therapy Type</label>
                    <input
                        type="text"
                        name="therapyType"
                        className="form-control"
                        value={session.therapyType}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Duration (Minutes)</label>
                    <input
                        type="number"
                        name="duration"
                        className="form-control"
                        value={session.duration}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Notes</label>
                    <textarea
                        name="notes"
                        className="form-control"
                        rows="4"
                        value={session.notes}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button className="btn btn-success">
                    Save Session
                </button>

            </form>

        </div>
    );
}

export default AddTherapySession;