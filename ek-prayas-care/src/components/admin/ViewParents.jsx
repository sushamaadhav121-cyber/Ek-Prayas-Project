import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ViewParents() {

    const [parents, setParents] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        getParents();
    }, []);

    const getParents = async () => {

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(
                "http://localhost:8080/api/v1/admin/parents",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (response.ok) {

                setParents(result.data);

            } else {

                alert(result.message);
            }

        } catch (error) {

            console.log(error);
        }
    };

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">
                All Parents
            </h2>

            <table className="table table-bordered table-striped">

                <thead className="table-dark">

                    <tr>
                        <th>ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {parents.map((parent) => (

                        <tr key={parent.id}>

                            <td>{parent.id}</td>
                            <td>{parent.fullName}</td>
                            <td>{parent.email}</td>
                            <td>{parent.phone}</td>
                            <td>{parent.address}</td>

                            <td>
                                <button
                                    className="btn btn-warning btn-sm"
                                    onClick={() =>
                                        navigate(`/admin/edit-parent/${parent.id}`)
                                    }
                                >
                                    Edit
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default ViewParents;