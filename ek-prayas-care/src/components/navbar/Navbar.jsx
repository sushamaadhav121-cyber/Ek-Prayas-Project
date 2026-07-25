import React from 'react'
import { Link, replace, useNavigate } from 'react-router-dom'

export default function Navbar() {

  // Logged in user
  let user = JSON.parse(localStorage.getItem("user"))

  let navigateTo = useNavigate()

  // Logout
  const handleLogout = () => {

    localStorage.removeItem("user")

    navigateTo("/", replace)

  }

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">

      <div className="container-fluid">

        <Link className="navbar-brand" to="/">
          <i className="bi bi-heart-pulse-fill me-2"></i>
          Ek-Prayas Care
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent">

          <span className="navbar-toggler-icon"></span>

        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent">

          {/* Left Menu */}

          <ul className="navbar-nav me-auto">

            <li className="nav-item">

              <Link className="nav-link" to="/">
                Home
              </Link>

            </li>

          </ul>

          {/* Right Menu */}

          <ul className="navbar-nav">

            {/* Not Logged In */}

            {
              !user &&
              <>
                <li className="nav-item">

                  <Link
                    className="nav-link"
                    to="/register">

                    Register

                  </Link>

                </li>

                <li className="nav-item">

                  <Link
                    className="nav-link"
                    to="/login">

                    Login

                  </Link>

                </li>
              </>
            }

            {/* Admin */}

            {
              user && user.role === "ADMIN" &&
              <>

                <li className="nav-item">

                  <Link
                    className="nav-link"
                    to="/admin">

                    Dashboard

                  </Link>

                </li>

                <li className="nav-item">

                  <Link
                    className="nav-link"
                    onClick={handleLogout}>

                    Logout

                  </Link>

                </li>

              </>
            }

            {/* Parent */}

            {
              user && user.role === "PARENT" &&
              <>

                <li className="nav-item">

                  <Link
                    className="nav-link"
                    to="/parent">

                    Dashboard

                  </Link>

                </li>

                <li className="nav-item">

                  <Link
                    className="nav-link"
                    onClick={handleLogout}>

                    Logout

                  </Link>

                </li>

              </>
            }

            {/* Therapist */}

            {
              user && user.role === "THERAPIST" &&
              <>

                <li className="nav-item">

                  <Link
                    className="nav-link"
                    to="/therapist">

                    Dashboard

                  </Link>

                </li>

                <li className="nav-item">

                  <Link
                    className="nav-link"
                    onClick={handleLogout}>

                    Logout

                  </Link>

                </li>

              </>
            }

          </ul>

        </div>

      </div>

    </nav>

  )
}