import React, { useState } from "react";
import {
    useLocation,
    useNavigate,
    useParams
} from "react-router-dom";

function UpdateTherapySession() {

    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const oldSession = location.state?.session;

    const [session, setSession] = useState({
        sessionDate: oldSession?.sessionDate || "",
        therapyType: oldSession?.therapyType || "",
        duration: oldSession?.duration || "",
        notes: oldSession?.notes || ""
    });

    const handleChange = (event) => {

        setSession({
            ...session,
            [event.target.name]: event.target.value
        });
    };

    const updateSession = async (event) => {

        event.preventDefault();

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(
                `http://localhost:8080/api/v1/therapy-session/update/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        ...session,
                        duration: Number(session.duration)
                    })
                }
            );

            const data = await response.json();

            alert(data.message);

            if (response.ok) {

                const childId =
                    oldSession?.specialChild?.id;

                if (childId) {
                    navigate(
                        `/therapist/session/view/${childId}`
                    );
                } else {
                    navigate("/therapist/children");
                }
            }

        } catch (error) {

            console.log(error);
            alert("Failed to update therapy session");
        }
    };

    if (!oldSession) {

        return (
            <div className="container mt-4 text-center">

                <h3>Session data not available</h3>

                <button
                    className="btn btn-primary mt-3"
                    onClick={() =>
                        navigate("/therapist/children")
                    }
                >
                    Back to Children
                </button>

            </div>
        );
    }

    return (
        <div className="container mt-4">

            <h2 className="text-center">
                Update Therapy Session
            </h2>

            <form
                className="mt-4"
                onSubmit={updateSession}
            >

                <div className="mb-3">

                    <label className="form-label">
                        Session Date
                    </label>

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

                    <label className="form-label">
                        Therapy Type
                    </label>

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

                    <label className="form-label">
                        Duration (Minutes)
                    </label>

                    <input
                        type="number"
                        name="duration"
                        className="form-control"
                        value={session.duration}
                        onChange={handleChange}
                        min="1"
                        required
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Notes
                    </label>

                    <textarea
                        name="notes"
                        className="form-control"
                        rows="4"
                        value={session.notes}
                        onChange={handleChange}
                        minLength="5"
                        maxLength="200"
                        required
                    />

                </div>

                <button
                    type="submit"
                    className="btn btn-warning"
                >
                    Update Session
                </button>

            </form>

        </div>
    );
}

export default UpdateTherapySession;