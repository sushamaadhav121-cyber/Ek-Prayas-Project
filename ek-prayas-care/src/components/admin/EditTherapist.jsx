import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditTherapist() {

    const { therapistId } = useParams();
    const navigate = useNavigate();

    const [therapist, setTherapist] = useState({
        fullName: "",
        email: "",
        specialization: "",
        qualification: "",
        contactNo: ""
    });

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        getTherapist();
    }, []);

    const getTherapist = async () => {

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

                const selectedTherapist = (result.data || []).find(
                    (item) => item.id === Number(therapistId)
                );

                if (!selectedTherapist) {
                    alert("Therapist not found.");
                    navigate("/admin/therapists");
                    return;
                }

                setTherapist({
                    fullName: selectedTherapist.fullName || "",
                    email: selectedTherapist.email || "",
                    specialization: selectedTherapist.specialization || "",
                    qualification: selectedTherapist.qualification || "",
                    contactNo: selectedTherapist.contactNo || ""
                });

            } else {

                alert(result.message || "Unable to fetch therapist.");

                navigate("/admin/therapists");
            }

        } catch (error) {

            console.error("Error fetching therapist:", error);

            alert("Something went wrong while fetching therapist.");

            navigate("/admin/therapists");

        } finally {

            setLoading(false);
        }
    };


    const handleChange = (event) => {

        const { name, value } = event.target;

        setTherapist((previousTherapist) => ({
            ...previousTherapist,
            [name]: value
        }));
    };


    const updateTherapist = async (event) => {

        event.preventDefault();

        const token = localStorage.getItem("token");

        try {

            setUpdating(true);

            const response = await fetch(
                `http://localhost:8080/api/v1/admin/update-therapist/${therapistId}`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(therapist)
                }
            );

            const result = await response.json();

            if (response.ok) {

                alert(
                    result.message ||
                    "Therapist updated successfully."
                );

                navigate("/admin/therapists");

            } else {

                alert(
                    result.message ||
                    "Unable to update therapist."
                );
            }

        } catch (error) {

            console.error("Error updating therapist:", error);

            alert(
                "Something went wrong while updating therapist."
            );

        } finally {

            setUpdating(false);
        }
    };


    if (loading) {

        return (
            <div className="container mt-5 text-center">
                <h5>Loading therapist...</h5>
            </div>
        );
    }


    return (

        <div className="container mt-4">

            <div className="row justify-content-center">

                <div className="col-md-8 col-lg-6">

                    <div className="card shadow">

                        <div className="card-header bg-dark text-white">

                            <h3 className="text-center mb-0">
                                Edit Therapist
                            </h3>

                        </div>

                        <div className="card-body">

                            <form onSubmit={updateTherapist}>

                                {/* Full Name */}
                                <div className="mb-3">

                                    <label className="form-label">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="fullName"
                                        value={therapist.fullName}
                                        onChange={handleChange}
                                        required
                                        minLength="3"
                                        maxLength="50"
                                    />

                                </div>


                                {/* Email */}
                                <div className="mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        value={therapist.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* Specialization */}
                                <div className="mb-3">

                                    <label className="form-label">
                                        Specialization
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="specialization"
                                        value={therapist.specialization}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* Qualification */}
                                <div className="mb-3">

                                    <label className="form-label">
                                        Qualification
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="qualification"
                                        value={therapist.qualification}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* Contact Number */}
                                <div className="mb-3">

                                    <label className="form-label">
                                        Contact Number
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="contactNo"
                                        value={therapist.contactNo}
                                        onChange={handleChange}
                                        required
                                        minLength="10"
                                        maxLength="10"
                                        pattern="[0-9]{10}"
                                    />

                                </div>


                                {/* Buttons */}
                                <div className="d-flex justify-content-between">

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            navigate("/admin/therapists")
                                        }
                                    >
                                        Cancel
                                    </button>


                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={updating}
                                    >

                                        {updating
                                            ? "Updating..."
                                            : "Update Therapist"}

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default EditTherapist;