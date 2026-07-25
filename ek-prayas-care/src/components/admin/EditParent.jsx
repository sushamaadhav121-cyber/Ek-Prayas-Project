import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditParent() {

    const { parentId } = useParams();
    const navigate = useNavigate();

    const [parent, setParent] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: ""
    });

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        getParent();
    }, []);

    const getParent = async () => {

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(
                "http://localhost:8080/api/v1/admin/parents",
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (response.ok) {

                const selectedParent = (result.data || []).find(
                    (item) => item.id === Number(parentId)
                );

                if (!selectedParent) {
                    alert("Parent not found.");
                    navigate("/admin/parents");
                    return;
                }

                setParent({
                    fullName: selectedParent.fullName || "",
                    email: selectedParent.email || "",
                    phone: selectedParent.phone || "",
                    address: selectedParent.address || ""
                });

            } else {
                alert(result.message || "Unable to fetch parent.");
                navigate("/admin/parents");
            }

        } catch (error) {

            console.error("Error fetching parent:", error);
            alert("Something went wrong.");
            navigate("/admin/parents");

        } finally {
            setLoading(false);
        }
    };

    const handleChange = (event) => {

        const { name, value } = event.target;

        setParent((previousParent) => ({
            ...previousParent,
            [name]: value
        }));
    };

    const updateParent = async (event) => {

        event.preventDefault();

        const token = localStorage.getItem("token");

        try {

            setUpdating(true);

            const response = await fetch(
                `http://localhost:8080/api/v1/admin/update-parent/${parentId}`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(parent)
                }
            );

            const result = await response.json();

            if (response.ok) {

                alert(result.message || "Parent updated successfully.");

                navigate("/admin/parents");

            } else {

                alert(result.message || "Unable to update parent.");
            }

        } catch (error) {

            console.error("Error updating parent:", error);

            alert("Something went wrong while updating parent.");

        } finally {

            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <h5>Loading parent...</h5>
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
                                Edit Parent
                            </h3>

                        </div>

                        <div className="card-body">

                            <form onSubmit={updateParent}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Full Name
                                    </label>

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

                                    <label className="form-label">
                                        Email
                                    </label>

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

                                    <label className="form-label">
                                        Phone
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="phone"
                                        value={parent.phone}
                                        onChange={handleChange}
                                        required
                                        minLength="10"
                                        maxLength="10"
                                        pattern="[0-9]{10}"
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Address
                                    </label>

                                    <textarea
                                        className="form-control"
                                        name="address"
                                        value={parent.address}
                                        onChange={handleChange}
                                        required
                                        rows="3"
                                    />

                                </div>

                                <div className="d-flex justify-content-between">

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            navigate("/admin/parents")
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
                                            : "Update Parent"}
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

export default EditParent;