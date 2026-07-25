import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function UpdateAssessment() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [communicationSkill, setCommunicationSkill] = useState("");
    const [motorSkill, setMotorSkill] = useState("");
    const [socialSkill, setSocialSkill] = useState("");
    const [remarks, setRemarks] = useState("");

    useEffect(() => {

        async function getAssessment() {

            const token = localStorage.getItem("token");

            try {
                const response = await fetch(
                    `http://localhost:8080/api/v1/assessment/get/${id}`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const text = await response.text();
                const responseObject = text ? JSON.parse(text) : {};

                if (response.ok && responseObject.data) {

                    const assessment = responseObject.data;
                    setCommunicationSkill(assessment.communicationSkill || "");
                    setMotorSkill(assessment.motorSkill || "");
                    setSocialSkill(assessment.socialSkill || "");
                    setRemarks(assessment.remarks || "");

                } else {
                    toast.error(
                        responseObject.message || "Assessment not found"
                    );
                }
            } 
            catch (error) {
                console.log(error);
                toast.error("Failed to load assessment");
            }
        }
        getAssessment();
    }, [id]);

    async function updateAssessment() {
        const token = localStorage.getItem("token");

        try {
            const response = await fetch(
                `http://localhost:8080/api/v1/assessment/update/${id}`,
                {
                    method: "PUT",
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

            const text = await response.text();
            const responseObject = text ? JSON.parse(text) : {};

            if (response.ok) {

                toast.success(responseObject.message ||
                    "Assessment updated successfully");
                navigate(-1);

            } else {

                toast.error(responseObject.message ||
                    "Assessment update failed");
            }

        } catch (error) {
            console.log(error);
            toast.error("Server connection failed");
        }
    }

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Update Assessment</h2>

            <div className="card p-4">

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

                    <textarea className="form-control" rows="4" value={remarks}onChange={(e) =>
                            setRemarks(e.target.value)}/>
                </div>

                <button
                    className="btn btn-primary" onClick={updateAssessment}>Update Assessment
                </button>

            </div>
        </div>
    );
}