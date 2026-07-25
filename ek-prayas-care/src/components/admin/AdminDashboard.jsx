import React from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
    return (
        <div className="container mt-5">

            <h2 className="text-center mb-4">
                Admin Dashboard
            </h2>

            <div className="row g-4 justify-content-center">

                <div className="col-md-4">
                    <div className="card shadow text-center p-4">
                        <h4>Add Parent</h4>

                        <p>Create a new parent account</p>

                        <Link
                            to="/admin/add-parent"
                            className="btn btn-primary"
                        >
                            Add Parent
                        </Link>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow text-center p-4">
                        <h4>Add Therapist</h4>

                        <p>Create a new therapist account</p>

                        <Link
                            to="/admin/add-therapist"
                            className="btn btn-success"
                        >
                            Add Therapist
                        </Link>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow text-center p-4">
                        <h4>View Parents</h4>

                        <p>View all registered parents</p>

                        <Link
                            to="/admin/parents"
                            className="btn btn-secondary"
                        >
                            View Parents
                        </Link>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow text-center p-4">
                        <h4>View Therapists</h4>

                        <p>View all registered therapists</p>

                        <Link
                            to="/admin/therapists"
                            className="btn btn-dark"
                        >
                            View Therapists
                        </Link>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow text-center p-4">
                        <h4>View Children</h4>

                        <p>View all registered special children</p>

                        <Link
                            to="/admin/children"
                            className="btn btn-warning"
                        >
                            View Children
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;