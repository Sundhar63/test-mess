import React from "react";
import { useNavigate, useRouteError } from "react-router";

export default function ErrorBoundary() {
    const error = useRouteError();
    const navigate = useNavigate();

    console.error("Application Error:", error);

    return (
        <div className="min-h-svh flex items-center justify-center p-4 bg-red-50">
            <div className="max-w-md w-full text-center space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-red-200">
                <div className="text-6xl font-extrabold text-red-600">Oops!</div>
                <h1 className="text-2xl font-bold text-slate-800">Something went wrong</h1>
                <p className="text-slate-500">
                    An unexpected error occurred. Our team has been notified (metaphorically).
                </p>
                {process.env.NODE_ENV === 'development' && (
                    <div className="text-left bg-slate-50 p-4 rounded text-xs text-red-800 font-mono overflow-auto max-h-40">
                        {error?.message || "Unknown Error"}
                    </div>
                )}
                <div className="pt-4">
                    <button 
                        onClick={() => {
                            window.location.href = "/";
                        }}
                        className="uk-btn uk-btn-primary w-full bg-red-600 hover:bg-red-700 border-red-600"
                    >
                        Reload Application
                    </button>
                </div>
            </div>
        </div>
    );
}
