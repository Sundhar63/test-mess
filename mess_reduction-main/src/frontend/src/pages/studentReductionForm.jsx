import React, { useState } from "react";
import { useNavigate } from "react-router";
import Logo from "../assets/cutnlogo.png";

export default function StudentReductionForm() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        student_name: "",
        roll_no: "",
        hostel_name: "",
        course_year: "",
        from_date: "",
        to_date: "",
        reduction_type: ""
    });
    const [errors, setErrors] = useState({});
    const [serverMessage, setServerMessage] = useState(null);
    const [loading, setLoading] = useState(false);

    const hostels = ["mahandhi", "vaigai", "kauveri", "godhavari", "thamirabarani", "yamuna", "khrishna"];
    const types = ["weekend", "leave", "others"];

    const handleChange = (e) => {
        const { id, value } = e.target;
        setForm((prev) => ({ ...prev, [id]: value }));
        setErrors((prev) => ({ ...prev, [id]: false }));
        setServerMessage(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!form.student_name.trim()) newErrors.student_name = "Required.";
        if (!form.roll_no.trim()) newErrors.roll_no = "Required.";
        if (!form.hostel_name.trim()) newErrors.hostel_name = "Required.";
        if (!form.course_year.trim()) newErrors.course_year = "Required.";
        if (!form.from_date.trim()) newErrors.from_date = "Required.";
        if (!form.to_date.trim()) newErrors.to_date = "Required.";
        if (!form.reduction_type.trim()) newErrors.reduction_type = "Required.";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/reduction", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) {
                setServerMessage({ type: "error", text: data.error || "Submission failed." });
            } else {
                setServerMessage({ type: "success", text: "Reduction form successfully submitted!" });
                // Reset form on success
                setForm({
                    student_name: "", roll_no: "", hostel_name: "", course_year: "",
                    from_date: "", to_date: "", reduction_type: ""
                });
            }
        } catch (err) {
            setServerMessage({ type: "error", text: "Network error. Is the backend running?" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-svh items-center justify-center p-4 md:bg-muted md:p-10">
            <div className="w-full max-w-2xl">
                <div className="fr-widget border-border bg-background text-foreground md:border md:p-8">
                    <div className="mb-6 flex justify-center">
                        <img src={Logo} className="w-24 m-auto" alt="Logo" />
                    </div>
                    <div className="flex flex-col space-y-1.5 mb-6">
                        <h1 className="uk-h4 text-blue-600 m-auto text-center">Mess Reduction Form</h1>
                        <p className="text-center text-sm text-gray-500">Apply for mess fee reduction</p>
                    </div>

                    {serverMessage && (
                        <div className={`mt-4 mb-4 rounded p-3 text-sm border ${serverMessage.type === 'error' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
                            {serverMessage.text}
                        </div>
                    )}

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Student Name */}
                            <div className="grid gap-y-1">
                                <label className={`uk-form-label ${errors.student_name ? "text-destructive" : ""}`} htmlFor="student_name">
                                    Student Name
                                </label>
                                <input
                                    className={`uk-input ${errors.student_name ? "uk-form-destructive" : ""}`}
                                    id="student_name" type="text" placeholder="John Doe"
                                    value={form.student_name} onChange={handleChange}
                                />
                                {errors.student_name && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.student_name}</div>}
                            </div>

                            {/* Roll No */}
                            <div className="grid gap-y-1">
                                <label className={`uk-form-label ${errors.roll_no ? "text-destructive" : ""}`} htmlFor="roll_no">
                                    Roll No
                                </label>
                                <input
                                    className={`uk-input ${errors.roll_no ? "uk-form-destructive" : ""}`}
                                    id="roll_no" type="text" placeholder="e.g. 21CS001"
                                    value={form.roll_no} onChange={handleChange}
                                />
                                {errors.roll_no && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.roll_no}</div>}
                            </div>

                            {/* Hostel Name */}
                            <div className="grid gap-y-1">
                                <label className={`uk-form-label ${errors.hostel_name ? "text-destructive" : ""}`} htmlFor="hostel_name">
                                    Hostel Name
                                </label>
                                <select
                                    id="hostel_name"
                                    className={`uk-select ${errors.hostel_name ? "uk-form-destructive" : ""}`}
                                    value={form.hostel_name} onChange={handleChange}
                                >
                                    <option value="">Select Hostel</option>
                                    {hostels.map(h => <option key={h} value={h}>{h.charAt(0).toUpperCase() + h.slice(1)}</option>)}
                                </select>
                                {errors.hostel_name && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.hostel_name}</div>}
                            </div>

                            {/* Course Year */}
                            <div className="grid gap-y-1">
                                <label className={`uk-form-label ${errors.course_year ? "text-destructive" : ""}`} htmlFor="course_year">
                                    Course Year
                                </label>
                                <input
                                    className={`uk-input ${errors.course_year ? "uk-form-destructive" : ""}`}
                                    id="course_year" type="text" placeholder="e.g. 3rd Year"
                                    value={form.course_year} onChange={handleChange}
                                />
                                {errors.course_year && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.course_year}</div>}
                            </div>

                            {/* From Date */}
                            <div className="grid gap-y-1">
                                <label className={`uk-form-label ${errors.from_date ? "text-destructive" : ""}`} htmlFor="from_date">
                                    From Date
                                </label>
                                <input
                                    className={`uk-input ${errors.from_date ? "uk-form-destructive" : ""}`}
                                    id="from_date" type="date"
                                    value={form.from_date} onChange={handleChange}
                                />
                                {errors.from_date && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.from_date}</div>}
                            </div>

                            {/* To Date */}
                            <div className="grid gap-y-1">
                                <label className={`uk-form-label ${errors.to_date ? "text-destructive" : ""}`} htmlFor="to_date">
                                    To Date
                                </label>
                                <input
                                    className={`uk-input ${errors.to_date ? "uk-form-destructive" : ""}`}
                                    id="to_date" type="date"
                                    value={form.to_date} onChange={handleChange}
                                />
                                {errors.to_date && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.to_date}</div>}
                            </div>

                            {/* Reduction Type */}
                            <div className="grid gap-y-1 md:col-span-2">
                                <label className={`uk-form-label ${errors.reduction_type ? "text-destructive" : ""}`} htmlFor="reduction_type">
                                    Type of Reduction
                                </label>
                                <select
                                    id="reduction_type"
                                    className={`uk-select ${errors.reduction_type ? "uk-form-destructive" : ""}`}
                                    value={form.reduction_type} onChange={handleChange}
                                >
                                    <option value="">Select Type</option>
                                    {types.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                                </select>
                                {errors.reduction_type && <div className="uk-anmt-shake uk-form-help text-destructive">{errors.reduction_type}</div>}
                            </div>
                        </div>

                        <button className="uk-btn uk-btn-primary block w-full mt-8" disabled={loading}>
                            {loading ? "Submitting..." : "Submit Application"}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <a className="uk-link" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
                            &larr; Back to Dashboard
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
