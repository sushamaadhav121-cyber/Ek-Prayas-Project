import React from "react";
import { Link } from "react-router-dom";

function TherapistDashboard() {
    return (
        <div className="container mt-5">

            <h2 className="text-center mb-4">Therapist Dashboard</h2>

            <div className="d-grid gap-3 col-6 mx-auto">

                <Link to="/therapist/profile" className="btn btn-success">Complete Profile</Link>

                <Link to="/therapist/view-profile" className="btn btn-primary">View Profile</Link>

                <Link to="/therapist/children" className="btn btn-warning">View All Children</Link>

            </div>

        </div>
    );
}

export default TherapistDashboard;