import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function ViewAssessment() {

    const { childId } = useParams();
    const [assessments, setAssessments] = useState([]);

    async function deleteAssessment(id) {
        if (!window.confirm("Are you sure you want to delete this assessment?")) {
            return;
        }
        const token = localStorage.getItem("token");
        const response = await fetch(
            `http://localhost:8080/api/v1/assessment/delete/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        const responseObject = await response.json();
        if (response.ok) {
            toast.success(responseObject.message);  
            setAssessments(
                assessments.filter(
                    assessment => assessment.id !== id
                )
            );
        } else {
            toast.error(responseObject.message);
        }
    }

    useEffect(() => {
        const token = localStorage.getItem("token");

        fetch(
            `http://localhost:8080/api/v1/assessment/view/${childId}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        )
        .then(async response => {
            let responseObject = {};
            try {
                responseObject = await response.json();
            } catch {
                responseObject = {};
            }

            if (response.ok) {
                setAssessments(responseObject.data || []);
            } else {
                toast.error(
                    responseObject.message ||
                    "Assessments could not be loaded"
                );
            }
        })
        .catch(error => {
            console.log(error);
            toast.error("Server connection failed");
        });

    }, [childId]);

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">
                Child Assessments
            </h2>

            <div className="mb-3">
                <Link
                    to={`/therapist/assessment/add/${childId}`}
                    className="btn btn-success"
                >
                    Add New Assessment
                </Link>
            </div>

            {assessments.length === 0 ? (

                <div className="alert alert-info text-center">
                    No assessments found
                </div>

            ) : (

                <table className="table table-bordered table-hover">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Date</th>
                            <th>Communication Skill</th>
                            <th>Motor Skill</th>
                            <th>Social Skill</th>
                            <th>Remarks</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {assessments.map(assessment => (

                            <tr key={assessment.id}>
                                <td>{assessment.id}</td>
                                <td>
                                    {assessment.assessmentDate}
                                </td>
                                <td>
                                    {assessment.communicationSkill}
                                </td>
                                <td>
                                    {assessment.motorSkill}
                                </td>
                                <td>
                                    {assessment.socialSkill}
                                </td>
                                <td>
                                    {assessment.remarks}
                                </td>
                                <td>
                                    <Link
                                        to={`/therapist/assessment/update/${assessment.id}`}
                                        className="btn btn-warning btn-sm me-2">Update
                                    </Link>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteAssessment(assessment.id)}>Delete
                                    </button>
                                </td>
                            </tr>

                        ))}
                    </tbody>

                </table>
            )}

            <Link to="/therapist/children" className="btn btn-secondary">Back to Children</Link>
        </div>
    );
}