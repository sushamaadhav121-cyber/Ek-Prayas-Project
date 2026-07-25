import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

export default function AddAssessment() {

    const { childId } = useParams();
    const navigate = useNavigate();

    const [communicationSkill, setCommunicationSkill] = useState("");
    const [motorSkill, setMotorSkill] = useState("");
    const [socialSkill, setSocialSkill] = useState("");
    const [remarks, setRemarks] = useState("");

    async function addAssessment() {

        const token = localStorage.getItem("token");

        const response = await fetch(
            `http://localhost:8080/api/v1/assessment/add/${childId}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    communicationSkill,
                    motorSkill,
                    socialSkill,
                    remarks
                })
            }
        );

        let responseObject = {};

        try {
            responseObject = await response.json();
        } catch {
            responseObject = {};
        }

        if (response.ok) {
            toast.success(
                responseObject.message || "Assessment added successfully"
            );

            navigate("/therapist/children");
        } else {
            toast.error(
                responseObject.message || "Assessment not added"
            );
        }
    }

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Add Assessment</h2>
            <div className="card p-4">
                <div className="mb-3">
                    <label className="form-label">Child ID</label>
                    <input className="form-control" value={childId} disabled/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Communication Skill</label>

                    <input type="text" className="form-control" value={communicationSkill}onChange={(e) =>
                                    setCommunicationSkill(e.target.value)}/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Motor Skill</label>

                    <input type="text" className="form-control" value={motorSkill}onChange={(e) =>
                                    setMotorSkill(e.target.value)}/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Social Skill</label>

                    <input type="text" className="form-control" value={socialSkill}onChange={(e) =>
                                    setSocialSkill(e.target.value)}/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Remarks</label>

                    <textarea
                        className="form-control" rows="4" value={remarks} onChange={(e) =>
                            setRemarks(e.target.value)}/>
                </div>

                <button className="btn btn-success" onClick={addAssessment}>Add Assessmen</button>

            </div>
        </div>
    );
}