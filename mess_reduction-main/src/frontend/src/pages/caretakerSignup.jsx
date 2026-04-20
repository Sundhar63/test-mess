import React, { useState } from "react";
import { useNavigate } from "react-router";
import Logo from "../assets/cutnlogo.png";

export default function CaretakerSignup() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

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
            const res = await fetch("/api/caretaker/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
            });
            const data = await res.json();
            if (!res.ok) {
                setServerError(data.error || "Signup failed. Please try again.");
            } else {
                navigate("/caretaker-login");
            }
        } catch (err) {
            setServerError("Network error. Is the backend running?");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-svh items-center justify-center p-4 md:bg-muted md:p-10">
            <div className="w-full max-w-md">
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

                    <form className="mt-6 space-y-6" onSubmit={handleSubmit}>

                        <div className="grid gap-y-1">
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

                        <div className="grid gap-y-1">
                            <label className={`uk-form-label ${errors.email ? "text-destructive" : ""}`} htmlFor="email">
                                Email
                            </label>
                            <input
                                className={`uk-input ${errors.email ? "uk-form-destructive" : ""}`}
                                id="email" type="text" placeholder="john@example.com"
                                value={form.email} onChange={handleChange}
                            />
                            {errors.email && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.email}</div>}
                        </div>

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

                        <button className="uk-btn uk-btn-primary block w-full" disabled={loading}>
                            {loading ? "Creating account..." : "Sign up"}
                        </button>
                    </form>
                    <div className="mt-6 text-center">
                        Already have an account?{" "}
                        <a className="uk-link" onClick={() => navigate("/caretaker-login")} style={{ cursor: "pointer" }}>
                            Sign in
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
