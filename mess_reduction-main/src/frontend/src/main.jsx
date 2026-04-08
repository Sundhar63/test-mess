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

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/student-login",
    element: <StudentLogin />,
  },
  {
    path: "/caretaker-login",
    element: <CaretakerLogin />,
  },
  {
    path: "/admin-login",
    element: <AdminLogin />,
  },

]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);

