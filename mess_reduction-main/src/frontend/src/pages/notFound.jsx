import React from "react";
import { useNavigate } from "react-router";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="min-h-svh flex items-center justify-center p-4 bg-slate-50">
            <div className="max-w-md w-full text-center space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-6xl font-extrabold text-blue-600">404</div>
                <h1 className="text-2xl font-bold text-slate-800">Page Not Found</h1>
                <p className="text-slate-500">
                    Oops! The page you're looking for doesn't exist or has been moved.
                </p>
                <div className="pt-4">
                    <button 
                        onClick={() => navigate("/")}
                        className="uk-btn uk-btn-primary w-full"
                    >
                        Return to Home
                    </button>
                </div>
            </div>
        </div>
    );
}
