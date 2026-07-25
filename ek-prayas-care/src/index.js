import React from 'react';
import ReactDOM from 'react-dom/client';


import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js';
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ToastContainer, Zoom } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Home from './components/Home';

import Login from './components/authentication/Login';
import Register from './components/authentication/Register';
import AdminDashboard from './components/admin/AdminDashboard';
import ParentDashboard from './components/parent/ParentDashboard';
import TherapistDashboard from './components/therapist/TherapistDashboard';
import ParentProfile from './components/parent/ParentProfile';
import AddChild from "./components/child/AddChild";
import ViewChild from "./components/child/ViewChild";
import UpdateChild from "./components/child/UpdateChild";
import AddAssessment from "./components/assessment/AddAssessment";
import ViewAssessment from "./components/assessment/ViewAssessment";
import UpdateAssessment from "./components/assessment/UpdateAssessment";
import ViewAllChildren from "./components/therapist/ViewAllChildren";
import TherapistAddAssessment from "./components/therapist/AddAssessment";
import TherapistViewAssessment from "./components/therapist/ViewAssessment";
import TherapistUpdateAssessment from "./components/therapist/UpdateAssessment";
import TherapistProfile from "./components/therapist/TherapistProfile";
import ViewTherapistProfile from "./components/therapist/ViewTherapistProfile";
import AddTherapySession from "./components/therapist/AddTherapySession";
import ViewTherapySessions from "./components/therapist/ViewTherapySessions";
import UpdateTherapySession from "./components/therapist/UpdateTherapySession";
import AddProgressReport from "./components/therapist/AddProgressReport";
import ViewProgressReports from "./components/therapist/ViewProgressReports";
import UpdateProgressReport from "./components/therapist/UpdateProgressReport";
import AddParent from "./components/admin/AddParent";
import AddTherapist from "./components/admin/AddTherapist";
import ViewParents from "./components/admin/ViewParents";
import ViewTherapists from "./components/admin/ViewTherapists";
import ViewChildren from "./components/admin/ViewChildren";
import EditTherapist from "./components/admin/EditTherapist";
import EditParent from "./components/admin/EditParent";

let routes = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    children: [

      {index: true, element: <Login />},
      {path: "login", element: <Login />},
      {path: "register", element: <Register />},
      {path: "admin", element: <AdminDashboard />},
      {path: "parent", element: <ParentDashboard />},
      {path: "therapist", element: <TherapistDashboard />},
      {path: "parent-profile", element: <ParentProfile /> },
      {path: "add-child", element: <AddChild /> },
      {path: "view-child", element: <ViewChild /> },
      {path: "update-child/:id", element: <UpdateChild />},
      {path: "add-assessment", element: <AddAssessment /> },
      {path: "view-assessment/:childId", element: <ViewAssessment /> },
      {path: "update-assessment/:id", element: <UpdateAssessment /> },
      {path: "therapist-dashboard", element: <TherapistDashboard />},
      {path: "/therapist/children", element: <ViewAllChildren />},
      {path:"/therapist/assessment/add/:childId", element: <TherapistAddAssessment />},
      {path: "/therapist/assessment/view/:childId", element: <TherapistViewAssessment />},
      {path: "/therapist/assessment/update/:id", element: <TherapistUpdateAssessment />},
      {path: "/therapist/profile", element: <TherapistProfile />},
      {path: "/therapist/view-profile", element: <ViewTherapistProfile />},
      {path: "/therapist/session/add/:childId", element: <AddTherapySession />},
      {path: "/therapist/session/view/:childId", element: <ViewTherapySessions />},
      {path: "/therapist/session/update/:id", element: <UpdateTherapySession />},
      {path: "/therapist/add-progress-report", element: <AddProgressReport />},
      {path: "/therapist/progress-report/view/:childId", element: <ViewProgressReports />},
      {path: "/therapist/progress-report/update", element: <UpdateProgressReport />},
      {path: "/admin/add-parent", element: <AddParent />},
      {path: "/admin/add-therapist", element: <AddTherapist />},
      {path:"/admin/parents", element: <ViewParents />},
      {path: "/admin/therapists", element: <ViewTherapists />},
      {path: "/admin/children", element: <ViewChildren />},
      {path: "/admin/edit-therapist/:therapistId", element: <EditTherapist />},
      {path: "/admin/edit-parent/:parentId", element: <EditParent />},
    ]
  }
]);

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <>
    <RouterProvider router={routes} />

    <ToastContainer
      position="top-right"
      autoClose={2000} 
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      transition={Zoom}
    />
  </>
);