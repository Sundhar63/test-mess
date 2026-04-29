import React, { useState } from "react";
import { useNavigate } from "react-router";
import Logo from "../assets/cutnlogo.png";

export default function StudentSignup() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", rollNo: "", hostelName: "", courseName: "", yearOfStudy: "", otp: "", password: "", confirm: "" });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [otpSentMsg, setOtpSentMsg] = useState("");

    const sendOtp = async () => {
        if (!form.email.trim()) {
            setErrors((prev) => ({ ...prev, email: "Email is required to send OTP." }));
            return;
        }
        setOtpLoading(true);
        setOtpSentMsg("");
        setServerError("");
        try {
            const res = await fetch("/api/send-otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: form.email }),
            });
            const data = await res.json();
            if (!res.ok) {
                setServerError(data.error || "Failed to send OTP.");
            } else {
                setOtpSentMsg(data.message || "OTP sent successfully!");
            }
        } catch (err) {
            setServerError("Network error while sending OTP.");
        } finally {
            setOtpLoading(false);
        }
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        setForm((prev) => ({ ...prev, [id]: value }));
        setErrors((prev) => ({ ...prev, [id]: false }));
        setServerError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = "The name field is required.";
        if (!form.email.trim()) newErrors.email = "The email field is required.";
        if (!form.rollNo.trim()) newErrors.rollNo = "The roll number field is required.";
        if (!form.hostelName.trim()) newErrors.hostelName = "The hostel name field is required.";
        if (!form.courseName.trim()) newErrors.courseName = "The course name field is required.";
        if (!form.yearOfStudy) newErrors.yearOfStudy = "The year of study field is required.";
        if (!form.otp.trim()) newErrors.otp = "The OTP field is required.";
        if (!form.password.trim()) newErrors.password = "The password field is required.";
        if (!form.confirm.trim()) {
            newErrors.confirm = "Please confirm your password.";
        } else if (form.password !== form.confirm) {
            newErrors.confirm = "Passwords do not match.";
        }
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    password: form.password,
                    roll_no: form.rollNo,
                    hostel_name: form.hostelName,
                    course_name: form.courseName,
                    year_of_study: form.yearOfStudy,
                    otp: form.otp
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                setServerError(data.error || "Signup failed. Please try again.");
            } else {
                navigate("/student-login");
            }
        } catch (err) {
            setServerError("Network error. Is the backend running?");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-svh items-center justify-center p-4 md:bg-muted md:p-10">
            <div className="w-full max-w-2xl">
                <div className="fr-widget border-border bg-background text-foreground md:border md:p-6">
                    <div className="mb-6 flex justify-center">
                        <a href="#">
                            <img src={Logo} className="w-sm m-auto" />
                        </a>
                    </div>
                    <div className="flex flex-col space-y-1.5">
                        <h1 className="uk-h4 text-blue-600 m-auto">Central University Of Tamil Nadu</h1>
                    </div>

                    {serverError && (
                        <div className="mt-4 rounded bg-red-50 p-3 text-sm text-red-600 border border-red-200">
                            {serverError}
                        </div>
                    )}

                    <form className="mt-6 grid gap-6 md:grid-cols-2 items-start" onSubmit={handleSubmit}>

                        {/* Full Name */}
                        <div className="grid gap-y-1 md:col-span-2">
                            <label className={`uk-form-label ${errors.name ? "text-destructive" : ""}`} htmlFor="name">
                                Full Name
                            </label>
                            <input
                                className={`uk-input ${errors.name ? "uk-form-destructive" : ""}`}
                                id="name" type="text" placeholder="John Doe"
                                value={form.name} onChange={handleChange}
                            />
                            {errors.name && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.name}</div>}
                        </div>

                        {/* Roll Number */}
                        <div className="grid gap-y-1">
                            <label className={`uk-form-label ${errors.rollNo ? "text-destructive" : ""}`} htmlFor="rollNo">
                                Roll Number
                            </label>
                            <input
                                className={`uk-input ${errors.rollNo ? "uk-form-destructive" : ""}`}
                                id="rollNo" type="text" placeholder="I200000"
                                value={form.rollNo} onChange={handleChange}
                            />
                            {errors.rollNo && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.rollNo}</div>}
                        </div>

                        {/* Year of Study */}
                        <div className="grid gap-y-1">
                            <label className={`uk-form-label ${errors.yearOfStudy ? "text-destructive" : ""}`} htmlFor="yearOfStudy">
                                Year of Study
                            </label>
                            <select
                                className={`uk-select ${errors.yearOfStudy ? "uk-form-destructive" : ""}`}
                                id="yearOfStudy"
                                value={form.yearOfStudy}
                                onChange={handleChange}
                            >
                                <option value="" disabled>Select year of study</option>
                                <option value="1">1st Year</option>
                                <option value="2">2nd Year</option>
                                <option value="3">3rd Year</option>
                                <option value="4">4th Year</option>
                                <option value="5">5th Year</option>
                            </select>
                            {errors.yearOfStudy && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.yearOfStudy}</div>}
                        </div>

                        {/* Course Name */}
                        <div className="grid gap-y-1">
                            <label className={`uk-form-label ${errors.courseName ? "text-destructive" : ""}`} htmlFor="courseName">
                                Course Name
                            </label>
                            <input
                                className={`uk-input ${errors.courseName ? "uk-form-destructive" : ""}`}
                                id="courseName" type="text" placeholder="B.Tech"
                                value={form.courseName} onChange={handleChange}
                            />
                            {errors.courseName && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.courseName}</div>}
                        </div>

                        {/* Hostel Name */}
                        <div className="grid gap-y-1">
                            <label className={`uk-form-label ${errors.hostelName ? "text-destructive" : ""}`} htmlFor="hostelName">
                                Hostel Name
                            </label>
                            <select
                                className={`uk-select ${errors.hostelName ? "uk-form-destructive" : ""}`}
                                id="hostelName"
                                value={form.hostelName}
                                onChange={handleChange}
                            >
                                <option value="" disabled>Select a hostel</option>
                                <option value="mahanadhi">mahanadhi</option>
                                <option value="vaigai">vaigai</option>
                                <option value="kauveri">kauveri</option>
                                <option value="godhavari">godhavari</option>
                                <option value="thamirabarani">thamirabarani</option>
                                <option value="yamuna">yamuna</option>
                                <option value="khrishna">khrishna</option>
                                <option value="ganga">ganga</option>
                            </select>
                            {errors.hostelName && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.hostelName}</div>}
                        </div>

                        {/* Email Address */}
                        <div className="grid gap-y-1 md:col-span-2">
                            <label className={`uk-form-label ${errors.email ? "text-destructive" : ""}`} htmlFor="email">
                                Email Address
                            </label>
                            <div className="flex space-x-2">
                                <input
                                    className={`uk-input ${errors.email ? "uk-form-destructive" : ""}`}
                                    id="email" type="text" placeholder="john@example.com"
                                    value={form.email} onChange={handleChange}
                                />
                                <button type="button" className="uk-btn uk-btn-default whitespace-nowrap" onClick={sendOtp} disabled={otpLoading}>
                                    {otpLoading ? "Sending..." : "Send OTP"}
                                </button>
                            </div>
                            {otpSentMsg && <div className="text-sm text-green-600">{otpSentMsg}</div>}
                            {errors.email && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.email}</div>}
                        </div>

                        {/* Verification OTP */}
                        <div className="grid gap-y-1 md:col-span-2">
                            <label className={`uk-form-label ${errors.otp ? "text-destructive" : ""}`} htmlFor="otp">
                                Verification OTP
                            </label>
                            <input
                                className={`uk-input ${errors.otp ? "uk-form-destructive" : ""}`}
                                id="otp" type="text" placeholder="6-digit OTP"
                                value={form.otp} onChange={handleChange}
                            />
                            {errors.otp && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.otp}</div>}
                        </div>

                        {/* Password */}
                        <div className="grid gap-y-1">
                            <label className={`uk-form-label ${errors.password ? "text-destructive" : ""}`} htmlFor="password">
                                Password
                            </label>
                            <input
                                className={`uk-input ${errors.password ? "uk-form-destructive" : ""}`}
                                id="password" type="password" placeholder="Password"
                                value={form.password} onChange={handleChange}
                            />
                            {errors.password && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.password}</div>}
                        </div>

                        {/* Confirm Password */}
                        <div className="grid gap-y-1">
                            <label className={`uk-form-label ${errors.confirm ? "text-destructive" : ""}`} htmlFor="confirm">
                                Confirm Password
                            </label>
                            <input
                                className={`uk-input ${errors.confirm ? "uk-form-destructive" : ""}`}
                                id="confirm" type="password" placeholder="Confirm Password"
                                value={form.confirm} onChange={handleChange}
                            />
                            {errors.confirm && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.confirm}</div>}
                        </div>

                        <div className="md:col-span-2 mt-2">
                            <button className="uk-btn uk-btn-primary block w-full" disabled={loading}>
                                {loading ? "Creating account..." : "Sign up"}
                            </button>
                        </div>
                    </form>
                    <div className="mt-6 text-center">
                        Already have an account?{" "}
                        <a className="uk-link" onClick={() => navigate("/student-login")} style={{ cursor: "pointer" }}>
                            Sign in
                        </a>
                    </div>
                    <div className="mt-4 text-center border-t pt-4">
                        <a className="uk-link text-black hover:text-slate-700" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
                            &larr; Back to Role Selection
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
