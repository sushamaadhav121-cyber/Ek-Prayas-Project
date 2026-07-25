import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ViewTherapists() {

    const [therapists, setTherapists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        getTherapists();
    }, []);

    const getTherapists = async () => {

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(
                "http://localhost:8080/api/v1/admin/therapists",
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (response.ok) {
                setTherapists(result.data || []);
            } else {
                alert(result.message || "Unable to fetch therapists.");
            }

        } catch (error) {

            console.error("Error fetching therapists:", error);
            alert("Something went wrong.");

        } finally {
            setLoading(false);
        }
    };

    const deleteTherapist = async (therapistId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this therapist?"
        );

        if (!confirmDelete) {
            return;
        }

        const token = localStorage.getItem("token");

        try {

            setDeletingId(therapistId);

            const response = await fetch(
                `http://localhost:8080/api/v1/admin/delete-therapist/${therapistId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (response.ok) {

                alert(result.message || "Therapist deleted successfully.");

                setTherapists((previousTherapists) =>
                    previousTherapists.filter(
                        (therapist) => therapist.id !== therapistId
                    )
                );

            } else {
                alert(result.message || "Unable to delete therapist.");
            }

        } catch (error) {

            console.error("Error deleting therapist:", error);
            alert("Something went wrong while deleting therapist.");

        } finally {
            setDeletingId(null);
        }
    };

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <h5>Loading therapists...</h5>
            </div>
        );
    }

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">
                All Therapists
            </h2>

            {therapists.length === 0 ? (

                <div className="alert alert-info text-center">
                    No therapists found.
                </div>

            ) : (

                <div className="table-responsive">

                    <table className="table table-bordered table-striped align-middle">

                        <thead className="table-dark">

                            <tr>
                                <th>ID</th>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Specialization</th>
                                <th>Qualification</th>
                                <th>Contact Number</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {therapists.map((therapist) => (

                                <tr key={therapist.id}>

                                    <td>{therapist.id}</td>
                                    <td>{therapist.fullName}</td>
                                    <td>{therapist.email}</td>
                                    <td>{therapist.specialization}</td>
                                    <td>{therapist.qualification}</td>
                                    <td>{therapist.contactNo}</td>
                                    <td>
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                           onClick={() =>
                                                    navigate(`/admin/edit-therapist/${therapist.id}`)}>Edit
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                deleteTherapist(therapist.id)
                                            }
                                            disabled={deletingId === therapist.id}>
                                            {deletingId === therapist.id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}

export default ViewTherapists;