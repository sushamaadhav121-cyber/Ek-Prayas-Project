import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ViewTherapySessions() {

    const { childId } = useParams();

    const [sessions, setSessions] = useState([]);
    
    const deleteSession = (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this therapy session?"
    );

    if (!confirmDelete) {
        return;
    }

    const token = localStorage.getItem("token");

    fetch(`http://localhost:8080/api/v1/therapy-session/delete/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    })
    .then(res => res.json())
    .then(data => {

        alert(data.message);

        setSessions(
            sessions.filter(session => session.id !== id)
        );

    })
    .catch(error => {
        console.log(error);
        alert("Failed to delete therapy session");
    });
};

    useEffect(() => {

        const token = localStorage.getItem("token");

        fetch(`http://localhost:8080/api/v1/therapy-session/view-child/${childId}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        })
        .then(res => res.json())
        .then(data => {
            setSessions(data.data || []);
        })
        .catch(error => console.log(error));

    }, [childId]);

    return (

        <div className="container mt-4">

            <h2 className="text-center">Therapy Sessions</h2>

            <table className="table table-bordered mt-4">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Session Date</th>
                        <th>Therapy Type</th>
                        <th>Duration</th>
                        <th>Notes</th>
                        <th>Update</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        sessions.map(session => (

                            <tr key={session.id}>

                                <td>{session.id}</td>
                                <td>{session.sessionDate}</td>
                                <td>{session.therapyType}</td>
                                <td>{session.duration}</td>
                                <td>{session.notes}</td>

                                <td>
                                    <Link to={`/therapist/session/update/${session.id}`}state={{ session }}className="btn btn-warning btn-sm">Update</Link>                                
                                </td>
                                <td>
                                    <button className="btn btn-danger btn-sm" onClick={() => deleteSession(session.id)}>Delete</button>
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>

    );
}

export default ViewTherapySessions;