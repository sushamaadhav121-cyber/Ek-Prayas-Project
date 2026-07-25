import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ViewProgressReports() {
  const { childId } = useParams();

  const [reports, setReports] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchReports = () => {
    fetch(
      `http://localhost:8080/api/v1/progress-report/view-child/${childId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    )
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch reports.");
        }

        return data;
      })
      .then((data) => {
        setReports(data.data || []);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
      });
  };

  useEffect(() => {
    fetchReports();
  }, [childId]);

  const deleteReport = async (reportId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this progress report?"
    );

    if (!confirmed) {
      return;
    }

    setMessage("");
    setError("");

    try {
      const response = await fetch(
        `http://localhost:8080/api/v1/progress-report/delete/${reportId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete report.");
      }

      setMessage(data.message || "Progress report deleted successfully.");

      setReports((previousReports) =>
        previousReports.filter((report) => report.id !== reportId)
      );
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center">Progress Reports</h2>

      {message && (
        <div className="alert alert-success mt-3">{message}</div>
      )}

      {error && <div className="alert alert-danger mt-3">{error}</div>}

      {reports.length === 0 && !error ? (
        <div className="alert alert-info mt-4">
          No progress reports found for this child.
        </div>
      ) : (
        <div className="table-responsive mt-4">
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Child Name</th>
                <th>Report Date</th>
                <th>Progress Level</th>
                <th>Comments</th>
                <th>Recommendations</th>
                <th>Therapist</th>
                <th>Update</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((report) => (
                <tr key={report.id}>
                  <td>{report.id}</td>
                  <td>{report.specialChild?.childName}</td>
                  <td>{report.reportDate}</td>
                  <td>{report.progressLevel}</td>
                  <td>{report.comments}</td>
                  <td>{report.recommendations}</td>
                  <td>{report.therapist?.fullName}</td>

                  <td>
                    <Link
                      to="/therapist/progress-report/update"
                      state={{ report }}
                      className="btn btn-warning btn-sm"
                    >
                      Update
                    </Link>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteReport(report.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Link to="/therapist/children" className="btn btn-secondary mt-3">
        Back
      </Link>
    </div>
  );
}

export default ViewProgressReports;