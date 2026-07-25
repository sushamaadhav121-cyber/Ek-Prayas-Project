import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function AddChild() {

    const { register, handleSubmit } = useForm();

    async function saveChild(data) {

        let user = JSON.parse(localStorage.getItem("user"));

        let response = await fetch(
            `http://localhost:8080/api/v1/child/save/${user.id}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${user.token}`
                },
                body: JSON.stringify(data)
            }
        );

        let responseObject = await response.json();

        if (response.ok) {
            toast.success(responseObject.message);
            console.log(responseObject);
        }
        else {
            toast.error(responseObject.message);
        }
    }

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">
                Add Special Child
            </h2>

            <form onSubmit={handleSubmit(saveChild)}>

                <table className="table table-bordered">

                    <tbody>

                        <tr>
                            <td>Child Name</td>
                            <td>
                                <input
                                    type="text"
                                    className="form-control"
                                    {...register("childName")}
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Age</td>
                            <td>
                                <input
                                    type="number"
                                    className="form-control"
                                    {...register("age")}
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Gender</td>
                            <td>
                                <select
                                    className="form-control"
                                    {...register("gender")}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                            </td>
                        </tr>

                        <tr>
                            <td>Birth Date</td>
                            <td>
                                <input
                                    type="date"
                                    className="form-control"
                                    {...register("birthDate")}
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Disability Type</td>
                            <td>
                                <input
                                    type="text"
                                    className="form-control"
                                    {...register("disabilityType")}
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Address</td>
                            <td>
                                <textarea
                                    className="form-control"
                                    {...register("address")}
                                ></textarea>
                            </td>
                        </tr>

                        <tr>
                            <td colSpan="2">
                                <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                >
                                    Save Child
                                </button>
                            </td>
                        </tr>

                    </tbody>

                </table>

            </form>

        </div>
    );
}