import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {

  const {
    register,
    handleSubmit,
    formState
  } = useForm();

  const navigateTo = useNavigate();

  async function collectFormData(formData) {

    try {

      const response = await fetch(
        "http://localhost:8080/api/v1/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const responseObject = await response.json();

      if (response.ok) {

        toast.success(responseObject.message);

        localStorage.setItem(
          "user",
          JSON.stringify(responseObject.data)
        );

        localStorage.setItem(
          "token",
          responseObject.data.token
        );

        const role = responseObject.data.role;

        if (role === "ADMIN") {

          navigateTo("/admin", {
            replace: true
          });

        } else if (role === "PARENT") {

          navigateTo("/parent", {
            replace: true
          });

        } else if (role === "THERAPIST") {

          const token = responseObject.data.token;
          const userId = responseObject.data.id;

          const therapistResponse = await fetch(
            `http://localhost:8080/api/v1/therapist/view/${userId}`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

          const therapistObject =
            await therapistResponse.json();

          if (
            therapistResponse.ok &&
            therapistObject.data
          ) {

            localStorage.setItem(
              "therapistId",
              therapistObject.data.id
            );

            navigateTo("/therapist", {
              replace: true
            });

          } else {

            toast.error(
              therapistObject.message ||
              "Therapist profile not found"
            );
          }
        }

      } else if (response.status === 404) {

        toast.error(responseObject.message);

      } else {

        toast.error(
          responseObject.message || "Login Failed"
        );
      }

    } catch (error) {

      console.error(error);

      toast.error(
        "Server connection failed. Please check backend."
      );
    }
  }

  return (
    <div className='mt-3'>
      <h1 className='text-center'>Login Here!</h1>
      <div className='d-flex justify-content-center'>
        <form className='w-50' onSubmit={handleSubmit(collectFormData)}>
          <table className='table table-hover table-bordered'>
            <tbody>
              <tr>
                <td>
                  <label htmlFor="userName" className="form-label">Username</label>
                </td>
                <td>

                  <input
                    type="text"
                    className="form-control"
                    id="userName"

                    {...register("userName",
                      {
                        required: { value: true, message: "Username is required" },
                        minLength: { value: 3, message: "Min 3 characters required" },
                        maxLength: { value: 20, message: "Max 20 characters allowed" }
                      })}/>

                  <div className='text-danger'>
                    {formState.errors?.userName?.message}
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <label htmlFor="password" className="form-label">Password</label>
                </td>
                <td>

                  <input
                    type="password"
                    className="form-control"
                    id="password"

                    {...register("password",
                      {
                        required: { value: true, message: "Password is required" },
                        minLength: { value: 5, message: "Min 5 characters required" }
                      })}/>

                  <div className='text-danger'>
                    {formState.errors?.password?.message}
                  </div>
                </td>
              </tr>
              <tr>
                <td colSpan={2}>

                  <button type="submit" className="btn btn-primary w-100 mt-4">Login</button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      </div>
    </div>

  )
}