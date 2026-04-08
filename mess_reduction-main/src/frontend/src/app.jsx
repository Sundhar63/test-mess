import { Routes, Route } from "react-router";
import Home from "./components/home";
import StudentLogin from "./pages/studentLogin.jsx";
import StudentSignup from "./pages/studentSignup.jsx";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Students-Login" element={<StudentLogin />} />
            <Route path="/Students-Signup" element={<StudentSignup />} />
        </Routes>
    );
}
export default App;
