import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ViewChild() {

    const navigate = useNavigate();
    const [children, setChildren] = useState([]);
    useEffect(() => {
        //API call
        loadChildren();
    }, []);

    //delete
    async function deleteChild(id) {

    let user = JSON.parse(localStorage.getItem("user"));
    let response = await fetch(
        `http://localhost:8080/api/v1/child/delete/${id}`,
        {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${user.token}`
            }
        }
    );

    let responseObject = await response.json();

    if (response.ok) {
        alert(responseObject.message);
        loadChildren();   // Table refresh
    }
    else {
        alert(responseObject.message);
    }
}

    async function loadChildren() {

        let user = JSON.parse(localStorage.getItem("user"));
        let response = await fetch(
            `http://localhost:8080/api/v1/child/view/${user.id}`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${user.token}`
                }
            }
        );

        let responseObject = await response.json();

        if (response.ok) {
            setChildren(responseObject.data);
        }
    }

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">My Children</h2>
            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Child Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Birth Date</th>
                        <th>Disability</th>
                        <th>Address</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        children.map((child) => (
                            <tr key={child.id}>
                                <td>{child.id}</td>
                                <td>{child.childName}</td>
                                <td>{child.age}</td>
                                <td>{child.gender}</td>
                                <td>{child.birthDate}</td>
                                <td>{child.disabilityType}</td>
                                <td>{child.address}</td>
                                <td>
                                    <div className="d-flex gap-2">
                                    <button className="btn btn-primary btn-sm me-2" onClick={() => navigate(`/update-child/${child.id}`)}>Update</button>
                                    <button className="btn btn-danger btn-sm" onClick={() => deleteChild(child.id)}>Delete</button>
                                    <button className="btn btn-success btn-sm me-2" onClick={() => navigate(`/view-assessment/${child.id}`)}>Assessment</button>
                                    </div>                               
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}