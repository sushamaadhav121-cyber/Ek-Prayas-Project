import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ViewAllChildren() {

    const [children, setChildren] = useState([]);

    useEffect(() => {

        const token = localStorage.getItem("token");

        fetch("http://localhost:8080/api/v1/child/all", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        })
        .then(res => res.json())
        .then(data => {
            setChildren(data.data || []);
        })
        .catch(error => console.log(error));

    }, []); 

    return (
        <div className="container mt-4">

            <h2 className="text-center">All Children</h2>

            <table className="table table-bordered mt-4">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Disability</th>
                        <th>Assessment</th>
                        <th>Assessment</th>
                        <th>Therapy</th>
                        <th>Therapy</th>
                        <th>Progress Report</th>
                        <th>Progress Report</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        children.map((child) => (
                            <tr key={child.id}>
                                <td>{child.id}</td>
                                <td>{child.childName}</td>
                                <td>{child.age}</td>
                                <td>{child.gender}</td>
                                <td>{child.disabilityType}</td>
                                <td>
                                    <Link to={`/therapist/assessment/add/${child.id}`} className="btn btn-success btn-sm">Add Assessment</Link>
                                </td>
                                <td>
                                    <Link to={`/therapist/assessment/view/${child.id}`} className="btn btn-primary btn-sm">View Assessments</Link>
                                </td>
                                <td>
                                    <Link to={`/therapist/session/add/${child.id}`} className="btn btn-warning btn-sm">Add Session</Link>
                                </td>

                                <td>
                                    <Link to={`/therapist/session/view/${child.id}`} className="btn btn-info btn-sm">View Sessions</Link>
                                </td>
                                <td>
                                    <Link to="/therapist/add-progress-report" state={{
                                                childId: child.id,
                                                childName: child.childName}}
                                                className="btn btn-secondary btn-sm">Add Report
                                    </Link>
                                </td>

                                <td>
                                    <Link to={`/therapist/progress-report/view/${child.id}`} className="btn btn-dark btn-sm">View Reports</Link>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}

export default ViewAllChildren;