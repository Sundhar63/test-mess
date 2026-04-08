import React from "react";
import { Link } from "react-router";
import Logo from "../assets/cutnlogo.png";
const Home = () => {
  return (
    /* <div classNameName=" bg-white shadow-lg rounded-xl p-6 m-auto flex gap-3">
    <button classNameName="bg-blue-100 hover:bg-blue-200 text-blue-600 font-medium px-6 py-2 rounded-lg transition duration-200">
    Student Login
    </button>
    <button classNameName="bg-green-100 hover:bg-green-200 text-green-600 font-medium py-2 rounded-lg transition duration-200">
    Caretaker Login</button>
    <button classNameName="bg-red-100 hover:bg-red-200 text-red-600 font-medium  py-2 rounded-lg transition duration-200">
    Admin Login</button>
    </div> */
    <div className="h-screen grid place-item-center">
      <div className="uk-card max-w-2xl m-auto px-6 rounded-lg">
        <div className="uk-card-header">
          <img className="m-auto mb-4 w-36" alt="logo" src={Logo} />
          <h3 className="uk-card-title text-blue-600">Cnetral University Of Tamil Nadu</h3>
        </div>
        <div className="uk-card-footer grid gap-2">
          <Link to="/student-login" className="uk-btn uk-btn-default">
            Students Login
          </Link>
          <Link to="/caretaker-login" className="uk-btn uk-btn-default" >Caretaker Login
          </Link>
          <Link to="/Admin-Login" className="uk-btn uk-btn-default" >
            Admin Login
          </Link>

        </div>
      </div>
    </div>

  );
};
export default Home;
