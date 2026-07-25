import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

function TherapistProfile() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    const user = JSON.parse(localStorage.getItem("user"));

    const saveProfile = async (formData) => {
        if (!user?.id || !user?.token) {
            toast.error("Please login again");
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:8080/api/v1/therapist/add/${user.id}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${user.token}`
                    },
                    body: JSON.stringify(formData)
                }
            );

            const responseText = await response.text();

            let result = {};

            if (responseText) {
                try {
                    result = JSON.parse(responseText);
                } catch (error) {
                    console.error(
                        "Invalid JSON response:",
                        responseText
                    );
                }
            }

            if (response.ok) {
                toast.success(
                    result.message ||
                    "Therapist profile saved successfully"
                );

                reset({
                    fullName: "",
                    email: "",
                    specialization: "",
                    qualification: "",
                    contactNo: ""
                });
            } else if (
                response.status === 401 ||
                response.status === 403
            ) {
                toast.error(
                    "Session expired or access denied. Please login again."
                );
            } else {
                toast.error(
                    result.message ||
                    "Therapist profile save failed"
                );
            }
        } catch (error) {
            console.error(error);
            toast.error("Unable to connect to server");
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">
                Therapist Complete Profile
            </h2>

            <form onSubmit={handleSubmit(saveProfile)}>
                <table className="table table-bordered">
                    <tbody>
                        <tr>
                            <td>Full Name</td>

                            <td>
                                <input
                                    type="text"
                                    className="form-control"
                                    {...register("fullName", {
                                        required:
                                            "Full name is required",
                                        minLength: {
                                            value: 3,
                                            message:
                                                "Minimum 3 characters required"
                                        }
                                    })}
                                />

                                <small className="text-danger">
                                    {errors.fullName?.message}
                                </small>
                            </td>
                        </tr>

                        <tr>
                            <td>Email</td>

                            <td>
                                <input
                                    type="email"
                                    className="form-control"
                                    {...register("email", {
                                        required:
                                            "Email is required"
                                    })}
                                />

                                <small className="text-danger">
                                    {errors.email?.message}
                                </small>
                            </td>
                        </tr>

                        <tr>
                            <td>Specialization</td>

                            <td>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Speech Therapy"
                                    {...register("specialization", {
                                        required:
                                            "Specialization is required"
                                    })}
                                />

                                <small className="text-danger">
                                    {
                                        errors.specialization
                                            ?.message
                                    }
                                </small>
                            </td>
                        </tr>

                        <tr>
                            <td>Qualification</td>

                            <td>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="M.Sc. Psychology"
                                    {...register("qualification", {
                                        required:
                                            "Qualification is required"
                                    })}
                                />

                                <small className="text-danger">
                                    {
                                        errors.qualification
                                            ?.message
                                    }
                                </small>
                            </td>
                        </tr>

                        <tr>
                            <td>Contact Number</td>

                            <td>
                                <input
                                    type="text"
                                    className="form-control"
                                    maxLength="10"
                                    {...register("contactNo", {
                                        required:
                                            "Contact number is required",
                                        pattern: {
                                            value: /^[0-9]{10}$/,
                                            message:
                                                "Enter valid 10 digit number"
                                        }
                                    })}
                                />

                                <small className="text-danger">
                                    {errors.contactNo?.message}
                                </small>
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

export default TherapistProfile;