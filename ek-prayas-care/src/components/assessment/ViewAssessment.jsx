import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function ViewAssessment() {

    const { childId } = useParams();
    const navigate = useNavigate();
    const [assessments, setAssessments] = useState([]);

    useEffect(() => {
        loadAssessments();
    }, []);

    async function loadAssessments() {

        let user = JSON.parse(localStorage.getItem("user"));

        let response = await fetch(`http://localhost:8080/api/v1/assessment/view/${childId}`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${user.token}`
                }
            }
        );

        let responseObject = await response.json();

        if (response.ok) {
            setAssessments(responseObject.data);
        }
    }

    async function deleteAssessment(id) {

        let user = JSON.parse(localStorage.getItem("user"));

        let response = await fetch(
            `http://localhost:8080/api/v1/assessment/delete/${id}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${user.token}`
                }
            }
        );

        let responseObject = await response.json();

        if (response.ok) {

            toast.success(responseObject.message);

            loadAssessments();

        } else {

            toast.error(responseObject.message);
        }
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-3">Assessment List</h2>
            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Date</th>
                        <th>Communication</th>
                        <th>Motor</th>
                        <th>Social</th>
                        <th>Remarks</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        assessments.map((assessment) => (
                            <tr key={assessment.id}>

                                <td>{assessment.id}</td>
                                <td>{assessment.assessmentDate}</td>
                                <td>{assessment.communicationSkill}</td>
                                <td>{assessment.motorSkill}</td>
                                <td>{assessment.socialSkill}</td>
                                <td>{assessment.remarks}</td>
                                <td>
                                    <button className="btn btn-primary btn-sm me-2" onClick={() => 
                                                        navigate(`/update-assessment/${assessment.id}`)}>Update</button>

                                    <button className="btn btn-danger btn-sm" onClick={() => deleteAssessment(assessment.id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}