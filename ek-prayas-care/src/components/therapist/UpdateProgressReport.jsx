import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function UpdateProgressReport() {
  const location = useLocation();
  const navigate = useNavigate();

  const report = location.state?.report;

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    reportDate: report?.reportDate || "",
    progressLevel: report?.progressLevel || "",
    comments: report?.comments || "",
    recommendations: report?.recommendations || "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!report?.id) {
      setError("Progress report information is not available.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/v1/progress-report/update/${report.id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update progress report.");
      }

      setMessage(data.message || "Progress report updated successfully.");

      const childId =
        report.specialChild?.id || data.data?.specialChild?.id;

      setTimeout(() => {
        navigate(`/therapist/progress-report/view/${childId}`);
      }, 1000);
    } catch (err) {
      console.error("Update error:", err);
      setError(err.message);
    }
  };

  if (!report) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">
          Progress report data is not available. Please open this page from the
          reports list.
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate(-1)}
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header bg-warning">
          <h3 className="mb-0">Update Progress Report</h3>
        </div>

        <div className="card-body">
          <div className="alert alert-info">
            Child:{" "}
            <strong>{report.specialChild?.childName}</strong>
          </div>

          {message && (
            <div className="alert alert-success">{message}</div>
          )}

          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Report Date</label>

              <input
                type="date"
                name="reportDate"
                className="form-control"
                value={formData.reportDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Progress Level</label>

              <select
                name="progressLevel"
                className="form-select"
                value={formData.progressLevel}
                onChange={handleChange}
                required
              >
                <option value="">Select Progress Level</option>
                <option value="Poor">Poor</option>
                <option value="Average">Average</option>
                <option value="Good">Good</option>
                <option value="Very Good">Very Good</option>
                <option value="Excellent">Excellent</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Comments</label>

              <textarea
                name="comments"
                className="form-control"
                rows="4"
                value={formData.comments}
                onChange={handleChange}
                minLength="5"
                maxLength="200"
                required
              />

              <small className="text-muted">
                {formData.comments.length}/200
              </small>
            </div>

            <div className="mb-3">
              <label className="form-label">Recommendations</label>

              <textarea
                name="recommendations"
                className="form-control"
                rows="4"
                value={formData.recommendations}
                onChange={handleChange}
                minLength="5"
                maxLength="200"
                required
              />

              <small className="text-muted">
                {formData.recommendations.length}/200
              </small>
            </div>

            <button type="submit" className="btn btn-warning">
              Update Report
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

export default UpdateProgressReport;