import React, { useEffect, useState } from "react";

function ViewChildren() {

    const [children, setChildren] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getChildren();
    }, []);

    const getChildren = async () => {

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(
                "http://localhost:8080/api/v1/admin/children",
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (response.ok) {

                setChildren(result.data || []);

            } else {

                alert(result.message);
            }

        } catch (error) {

            console.log(error);
            alert("Something went wrong.");

        } finally {

            setLoading(false);
        }
    };

    if (loading) {

        return (
            <div className="container mt-5 text-center">
                <h4>Loading...</h4>
            </div>
        );
    }

    return (

        <div className="container mt-4">

            <h2 className="text-center mb-4">
                All Special Children
            </h2>

            <div className="table-responsive">

                <table className="table table-bordered table-striped">

                    <thead className="table-dark">

                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Disability Type</th>
                            <th>Parent</th>
                        </tr>

                    </thead>

                    <tbody>

                        {children.length > 0 ? (

                            children.map((child) => (

                                <tr key={child.id}>

                                    <td>{child.id}</td>
                                    <td>{child.fullName}</td>
                                    <td>{child.age}</td>
                                    <td>{child.gender}</td>
                                    <td>{child.disabilityType}</td>
                                    <td>{child.parent?.fullName}</td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td colSpan="6" className="text-center">
                                    No Children Found
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default ViewChildren;