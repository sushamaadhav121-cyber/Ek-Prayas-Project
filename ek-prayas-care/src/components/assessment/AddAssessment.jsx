import React, { useState } from "react";
import { toast } from "react-toastify";

export default function AddAssessment() {

    const [childId, setChildId] = useState("");
    const [communicationSkill, setCommunicationSkill] = useState("");
    const [motorSkill, setMotorSkill] = useState("");
    const [socialSkill, setSocialSkill] = useState("");
    const [remarks, setRemarks] = useState("");

    async function addAssessment() {

        let user = JSON.parse(localStorage.getItem("user"));

        let response = await fetch(
            `http://localhost:8080/api/v1/assessment/add/${childId}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${user.token}`
                },
                body: JSON.stringify({
                    communicationSkill,
                    motorSkill,
                    socialSkill,
                    remarks
                })
            }
        );

        let responseObject = await response.json();

        if (response.ok) {

            toast.success(responseObject.message);

            setChildId("");
            setCommunicationSkill("");
            setMotorSkill("");
            setSocialSkill("");
            setRemarks("");

        } else {
            toast.error(responseObject.message);
        }
    }
    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">
                Add Assessment
            </h2>

            <div className="card p-4">
                <div className="mb-3">
                    <label className="form-label">Child ID</label>
                    <input type="number" className="form-control" value={childId} onChange={(e) => setChildId(e.target.value)}/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Communication Skill</label>
                    <input type="text" className="form-control" value={communicationSkill} onChange={(e) => setCommunicationSkill(e.target.value)}/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Motor Skill</label>
                    <input type="text" className="form-control" value={motorSkill} onChange={(e) => setMotorSkill(e.target.value)}/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Social Skill</label>
                    <input type="text" className="form-control" value={socialSkill} onChange={(e) => setSocialSkill(e.target.value)}/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Remarks</label>
                    <textarea className="form-control" value={remarks} onChange={(e) => setRemarks(e.target.value)}/>
                </div>

                <button className="btn btn-success" onClick={addAssessment}>Add Assessment</button>
            </div>

        </div>
    );
}