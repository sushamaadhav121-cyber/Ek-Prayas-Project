import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function ParentDashboard() {

    const { register, handleSubmit } = useForm();

    async function saveProfile(formData) {

        let user = JSON.parse(localStorage.getItem("user"));

        let response = await fetch(
            `http://localhost:8080/api/v1/parent/save-profile/${user.id}`,
            {
                method: "POST",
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
        }
        else {
            toast.error("Profile Save Failed");
        }
    }

    return (
        <div className="container mt-4">

            <h2 className="text-center">
                Parent Complete Profile
            </h2>

            <form onSubmit={handleSubmit(saveProfile)}>

                <table className="table table-bordered">

                    <tbody>

                        <tr>
                            <td>Full Name</td>
                            <td>
                                <input
                                    className="form-control"
                                    {...register("fullName")}
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Email</td>
                            <td>
                                <input
                                    className="form-control"
                                    {...register("email")}
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Phone</td>
                            <td>
                                <input
                                    className="form-control"
                                    {...register("phone")}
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
                                    Save Profile
                                </button>
                            </td>
                        </tr>

                    </tbody>

                </table>

            </form>

        </div>
    );
}