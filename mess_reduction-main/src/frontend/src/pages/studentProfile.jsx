import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Logo from "../assets/cutnlogo.png";

export default function StudentProfile() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [reductions, setReductions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = sessionStorage.getItem("user");
        if (!storedUser) {
            navigate("/student-login");
            return;
        }
        const userData = JSON.parse(storedUser);
        setUser(userData);
        fetchReductions(userData.roll_no);
    }, [navigate]);

    const fetchReductions = async (rollNo) => {
        try {
            const res = await fetch(`/api/reductions/${rollNo}`);
            if (res.ok) {
                const data = await res.json();
                setReductions(data);
            }
        } catch (err) {
            console.error("Failed to fetch reductions:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem("user");
        navigate("/student-login");
    };

    if (!user) return null;

    return (
        <div className="min-h-svh bg-slate-50 p-4 md:p-8">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex items-center space-x-4 mb-4 md:mb-0">
                        <img src={Logo} className="w-16 h-16 object-contain" alt="CUTN Logo" />
                        <div>
                            <h1 className="text-2xl font-bold text-slate-800">Student Profile</h1>
                            <p className="text-slate-500">Central University of Tamil Nadu</p>
                        </div>
                    </div>
                    <div className="flex space-x-3">
                        <button 
                            className="uk-btn uk-btn-primary"
                            onClick={() => navigate("/student/reduction")}
                        >
                            Apply Reduction
                        </button>
                        <button 
                            className="uk-btn uk-btn-default"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
                        <div className="text-center">
                            <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                                {user.name?.charAt(0).toUpperCase()}
                            </div>
                            <h2 className="text-xl font-bold text-slate-800">{user.name}</h2>
                            <p className="text-slate-500 text-sm">{user.email}</p>
                        </div>
                        
                        <div className="space-y-4 border-t pt-6">
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm font-medium">Roll Number</span>
                                <span className="text-slate-800 text-sm font-semibold">{user.roll_no}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm font-medium">Hostel</span>
                                <span className="text-slate-800 text-sm font-semibold capitalize">{user.hostel_name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm font-medium">Course</span>
                                <span className="text-slate-800 text-sm font-semibold">{user.course_name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm font-medium">Year of Study</span>
                                <span className="text-slate-800 text-sm font-semibold">{user.year_of_study} Year</span>
                            </div>
                        </div>
                    </div>

                    {/* Reduction History */}
                    <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                            Reduction History
                            <span className="ml-2 px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full">
                                {reductions.length}
                            </span>
                        </h3>

                        {loading ? (
                            <div className="flex justify-center py-12">
                                <span className="uk-loading uk-loading-spinner text-primary"></span>
                            </div>
                        ) : reductions.length === 0 ? (
                            <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                                <p className="text-slate-500">No mess reduction records found.</p>
                                <button 
                                    className="mt-4 text-blue-600 font-medium hover:underline"
                                    onClick={() => navigate("/student/reduction")}
                                >
                                    Apply for your first reduction
                                </button>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="uk-table uk-table-divider uk-table-hover">
                                    <thead>
                                        <tr>
                                            <th className="text-xs uppercase text-slate-500">From</th>
                                            <th className="text-xs uppercase text-slate-500">To</th>
                                            <th className="text-xs uppercase text-slate-500">Type</th>
                                            <th className="text-xs uppercase text-slate-500 text-right">Details</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reductions.map((item) => (
                                            <tr key={item.id} className="group hover:bg-slate-50 transition-colors">
                                                <td className="py-4 text-sm text-slate-700">
                                                    {new Date(item.from_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                                </td>
                                                <td className="py-4 text-sm text-slate-700">
                                                    {new Date(item.to_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                                </td>
                                                <td className="py-4">
                                                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                                                        item.reduction_type === 'leave' ? 'bg-orange-100 text-orange-600' :
                                                        item.reduction_type === 'weekend' ? 'bg-blue-100 text-blue-600' :
                                                        'bg-slate-100 text-slate-600'
                                                    }`}>
                                                        {item.reduction_type}
                                                    </span>
                                                </td>
                                                <td className="py-4 text-right">
                                                    <button className="text-slate-400 group-hover:text-blue-600 transition-colors">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-auto" viewBox="0 0 20 20" fill="currentColor">
                                                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                                        </svg>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
