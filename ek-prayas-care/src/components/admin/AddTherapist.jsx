import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddTherapist() {

    const navigate = useNavigate();

    const [therapist, setTherapist] = useState({
        fullName: "",
        email: "",
        specialization: "",
        qualification: "",
        contactNo: "",
        userName: "",
        password: ""
    });

    const handleChange = (e) => {
        setTherapist({
            ...therapist,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(
                "http://localhost:8080/api/v1/admin/add-therapist",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(therapist)
                }
            );

            const result = await response.json();

            if (response.ok) {

                alert(result.message);

                navigate("/admin/therapists");

            } else {

                alert(result.message);
            }

        } catch (error) {

            console.log(error);
            alert("Something went wrong.");
        }
    };

    return (
        <div className="container mt-4">

            <div className="card shadow p-4">

                <h2 className="text-center mb-4">
                    Add Therapist
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label>Full Name</label>
                        <input
                            type="text"
                            className="form-control"
                            name="fullName"
                            value={therapist.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Email</label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={therapist.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Specialization</label>
                        <input
                            type="text"
                            className="form-control"
                            name="specialization"
                            value={therapist.specialization}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Qualification</label>
                        <input
                            type="text"
                            className="form-control"
                            name="qualification"
                            value={therapist.qualification}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Contact Number</label>
                        <input
                            type="text"
                            className="form-control"
                            name="contactNo"
                            value={therapist.contactNo}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Username</label>
                        <input
                            type="text"
                            className="form-control"
                            name="userName"
                            value={therapist.userName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Password</label>
                        <input
                            type="password"
                            className="form-control"
                            name="password"
                            value={therapist.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-success w-100"
                    >
                        Add Therapist
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AddTherapist;