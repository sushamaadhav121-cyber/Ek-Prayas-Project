import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function AddProgressReport() {

    const location = useLocation();
    const navigate = useNavigate();

    const childId = location.state?.childId;
    const childName = location.state?.childName;

    const therapistId = localStorage.getItem("therapistId");
    const token = localStorage.getItem("token");

    const [report, setReport] = useState({
        reportDate: "",
        progressLevel: "",
        comments: "",
        recommendations: ""
    });

    const handleChange = (event) => {

        setReport({
            ...report,
            [event.target.name]: event.target.value
        });

    };

    const handleSubmit = (event) => {

        event.preventDefault();

        fetch(`http://localhost:8080/api/v1/progress-report/add/${childId}/${therapistId}`, {

            method: "POST",

            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },

            body: JSON.stringify(report)

        })

        .then(res => res.json())

        .then(data => {

            alert(data.message);

            setReport({
                reportDate: "",
                progressLevel: "",
                comments: "",
                recommendations: ""
            });

            navigate(`/therapist/progress-report/view/${childId}`);

        })

        .catch(error => {

            console.log(error);
            alert("Unable to add progress report.");

        });

    };

    return (

        <div className="container mt-4">

            <div className="card">

                <div className="card-header bg-primary text-white">
                    <h3>Add Progress Report</h3>
                </div>

                <div className="card-body">

                    <h5 className="mb-3">
                        Child : {childName}
                    </h5>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label>Report Date</label>

                            <input
                                type="date"
                                name="reportDate"
                                className="form-control"
                                value={report.reportDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">

                            <label>Progress Level</label>

                            <select
                                name="progressLevel"
                                className="form-control"
                                value={report.progressLevel}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select</option>
                                <option value="Poor">Poor</option>
                                <option value="Average">Average</option>
                                <option value="Good">Good</option>
                                <option value="Very Good">Very Good</option>
                                <option value="Excellent">Excellent</option>
                            </select>

                        </div>

                        <div className="mb-3">

                            <label>Comments</label>

                            <textarea
                                name="comments"
                                className="form-control"
                                rows="4"
                                value={report.comments}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label>Recommendations</label>

                            <textarea
                                name="recommendations"
                                className="form-control"
                                rows="4"
                                value={report.recommendations}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <button
                            type="submit"
                            className="btn btn-success">Save Report
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={() => navigate(-1)}
                        >
                            Back
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );
}

export default AddProgressReport;