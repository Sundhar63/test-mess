// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./app.jsx";
// import { BrowserRouter } from "react-router";
//
// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
// 	<BrowserRouter>
//     		<App />
// 	</BrowserRouter>
//   </React.StrictMode>
// );
//

import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css';
import Home from "./components/home";
import StudentLogin from "./pages/studentLogin.jsx";
import CaretakerLogin from "./pages/caretakerLogin.jsx";
import AdminLogin from "./pages/adminLogin.jsx";
import StudentSignup from "./pages/studentSignup.jsx";
import StudentReductionForm from "./pages/studentReductionForm.jsx";
import StudentProfile from "./pages/studentProfile.jsx";
import NotFound from "./pages/notFound.jsx";
import ErrorBoundary from "./components/errorBoundary.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/student-login",
    element: <StudentLogin />,
  },
  {
    path: "/student-signup",
    element: <StudentSignup />,
  },
  {
    path: "/student/profile",
    element: <StudentProfile />,
  },
  {
    path: "/caretaker-login",
    element: <CaretakerLogin />,
  },
  {
    path: "/admin-login",
    element: <AdminLogin />,
  },
  {
    path: "/student/reduction",
    element: <StudentReductionForm />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);

