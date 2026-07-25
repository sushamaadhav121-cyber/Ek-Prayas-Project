import React from "react";
import { Link } from "react-router-dom";

export default function ParentDashboard() {

    return (
        <div className="container mt-5">

            <h2 className="text-center">Parent Dashboard</h2>

            <div className="d-grid gap-3 col-4 mx-auto">

                <Link to="/parent-profile" className="btn btn-primary">Complete Profile</Link>

                <Link to="/add-child" className="btn btn-success">Add Child</Link>

                <Link to="/view-child"className="btn btn-warning">View Children</Link>

            </div>

        </div>
    );
}