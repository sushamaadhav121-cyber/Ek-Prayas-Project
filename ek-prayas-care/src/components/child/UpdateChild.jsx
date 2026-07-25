import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function UpdateChild() {

    const { id } = useParams();
    const navigate = useNavigate();
    const { register, handleSubmit, reset } = useForm();

    useEffect(() => {
        loadChild();
    }, []);

    async function loadChild() {
        let user = JSON.parse(localStorage.getItem("user"));

        let response = await fetch(
            `http://localhost:8080/api/v1/child/get/${id}`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${user.token}`
                }
            }
        );

        let responseObject = await response.json();

        if (response.ok) {
            reset(responseObject.data);
        }
        else {
            toast.error(responseObject.message);
        }
    }

    async function updateChild(formData) {

        let user = JSON.parse(localStorage.getItem("user"));
        let response = await fetch(
            `http://localhost:8080/api/v1/child/update/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${user.token}`
                },
                body: JSON.stringify(formData)
            }
        );

        let responseObject = await response.json();

        if (response.ok) {
            toast.success(responseObject.message);
            navigate("/view-child");
        }
        else {
            toast.error(responseObject.message);
        }
    }

    return (
        <div className="container mt-4">
            <h2 className="text-center">Update Child</h2>
            <form onSubmit={handleSubmit(updateChild)}>
                <table className="table table-bordered">
                    <tbody>
                        <tr>
                            <td>Child Name</td>
                            <td>
                                <input className="form-control" {...register("childName")}/>
                            </td>
                        </tr>

                        <tr>
                            <td>Age</td>
                            <td>
                                <input type="number" className="form-control" {...register("age")}/>
                            </td>
                        </tr>

                        <tr>
                            <td>Gender</td>
                            <td>
                                <select className="form-control" {...register("gender")}>
                                    <option value="">Select Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                </select>
                            </td>
                        </tr>

                        <tr>
                            <td>Birth Date</td>
                            <td>
                                <input type="date" className="form-control" {...register("birthDate")}/>
                            </td>
                        </tr>

                        <tr>
                            <td>Disability Type</td>
                            <td>
                                <input className="form-control" {...register("disabilityType")}/>
                            </td>
                        </tr>

                        <tr>
                            <td>Address</td>
                            <td>
                                <textarea className="form-control" {...register("address")}></textarea>
                            </td>
                        </tr>

                        <tr>
                            <td colSpan="2">
                                <button className="btn btn-success w-100" type="submit">Update Child</button>
                            </td>
                        </tr>

                    </tbody>
                </table>
            </form>
        </div>
    );
}