import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddParent() {

    const navigate = useNavigate();

    const [parent, setParent] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        userName: "",
        password: ""
    });

    const handleChange = (e) => {
        setParent({
            ...parent,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(
                "http://localhost:8080/api/v1/admin/add-parent",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(parent)
                }
            );

            const result = await response.json();

            if (response.ok) {

                alert(result.message);

                navigate("/admin/parents");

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
                    Add Parent
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label>Full Name</label>
                        <input
                            type="text"
                            className="form-control"
                            name="fullName"
                            value={parent.fullName}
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
                            value={parent.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Phone</label>
                        <input
                            type="text"
                            className="form-control"
                            name="phone"
                            value={parent.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Address</label>
                        <textarea
                            className="form-control"
                            name="address"
                            value={parent.address}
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
                            value={parent.userName}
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
                            value={parent.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                    >
                        Add Parent
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AddParent;