import { Routes, Route } from "react-router";
import Home from "./components/home";
import StudentLogin from "./pages/studentLogin.jsx";
import StudentSignup from "./pages/studentSignup.jsx";
import StudentProfile from "./pages/studentProfile.jsx";
import StudentReductionForm from "./pages/studentReductionForm.jsx";
import NotFound from "./pages/notFound.jsx";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/student-login" element={<StudentLogin />} />
            <Route path="/student-signup" element={<StudentSignup />} />
            <Route path="/student/profile" element={<StudentProfile />} />
            <Route path="/student/reduction" element={<StudentReductionForm />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
export default App;
