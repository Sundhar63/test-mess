import React, { useState } from "react";
import { useNavigate } from "react-router";

const AdminLogin = () => {
	const navigate = useNavigate();
	return (
		<div className="flex min-h-svh items-center justify-center">
			<div className="text-center">
				<h1 className="uk-h3 mb-4">Admin Login</h1>
				<p className="mb-6 text-slate-500">Feature coming soon...</p>
				<a className="uk-link text-black hover:text-slate-700" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>&larr; Back to Role Selection</a>
			</div>
		</div>
	);
};

export default AdminLogin;
