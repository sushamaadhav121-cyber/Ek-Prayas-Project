import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function ViewTherapistProfile() {
    const [therapist, setTherapist] = useState(null);
    const [editMode, setEditMode] = useState(false);

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const response = await fetch(
                `http://localhost:8080/api/v1/therapist/view/${user.id}`,
                {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                }
            );

            const result = await response.json();

            if (response.ok) {
                setTherapist(result.data);
            } else {
                toast.error(result.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("Unable to load profile");
        }
    };

    const handleChange = (event) => {
        setTherapist({
            ...therapist,
            [event.target.name]: event.target.value
        });
    };

    const updateProfile = async () => {
        try {
            const response = await fetch(
                `http://localhost:8080/api/v1/therapist/update/${therapist.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${user.token}`
                    },
                    body: JSON.stringify(therapist)
                }
            );

            const result = await response.json();

            if (response.ok) {
                toast.success(
                    result.message ||
                    "Profile updated successfully"
                );

                setTherapist(result.data);
                setEditMode(false);
            } else {
                toast.error(result.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("Unable to update profile");
        }
    };

    if (!therapist) {
        return (
            <div className="container mt-5 text-center">
                <h4>Loading Profile...</h4>
            </div>
        );
    }

    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-7">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">
                            <h3 className="text-center mb-0">
                                Therapist Profile
                            </h3>
                        </div>

                        <div className="card-body">

                            <div className="mb-3">
                                <label className="form-label">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="fullName"
                                    className="form-control"
                                    value={therapist.fullName || ""}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    value={therapist.email || ""}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Specialization
                                </label>

                                <input
                                    type="text"
                                    name="specialization"
                                    className="form-control"
                                    value={therapist.specialization || ""}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Qualification
                                </label>

                                <input
                                    type="text"
                                    name="qualification"
                                    className="form-control"
                                    value={therapist.qualification || ""}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Contact Number
                                </label>

                                <input
                                    type="text"
                                    name="contactNo"
                                    className="form-control"
                                    value={therapist.contactNo || ""}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            {!editMode ? (
                                <button
                                    className="btn btn-warning w-100"
                                    onClick={() => setEditMode(true)}
                                >
                                    Update Profile
                                </button>
                            ) : (
                                <div className="d-flex gap-2">

                                    <button
                                        className="btn btn-success w-50"
                                        onClick={updateProfile}
                                    >
                                        Save Changes
                                    </button>

                                    <button
                                        className="btn btn-secondary w-50"
                                        onClick={() => {
                                            setEditMode(false);
                                            loadProfile();
                                        }}
                                    >
                                        Cancel
                                    </button>

                                </div>
                            )}

                            <Link
                                to="/therapist"
                                className="btn btn-outline-dark w-100 mt-3"
                            >
                                Back to Dashboard
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ViewTherapistProfile;