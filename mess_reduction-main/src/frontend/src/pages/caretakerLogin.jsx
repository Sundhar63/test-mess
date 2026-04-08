import React, { useState } from "react";
import { useNavigate } from "react-router";
import Logo from "../assets/cutnlogo.png";

export default function () {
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
					<form className="mt-6 space-y-6" action="#" method="POST">
						<div className="grid gap-y-1">
							<label className="uk-form-label text-destructive" for="email">
								Email
							</label>
							<input
								className="uk-input uk-form-destructive"
								id="email"
								type="text"
								placeholder="john@example.com"
								required
							/>
							<div className="uk-anmt-shake uk-form-help text-destructive">
								The email field is required.
							</div>
						</div>
						<div className="grid gap-y-1">
							<label className="uk-form-label" for="password">Password</label>
							<input
								className="uk-input"
								id="password"
								type="password"
								placeholder="Password"
							/>
						</div>
						<button className="uk-btn uk-btn-primary block w-full">Sign in</button>
						<div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
						</div>
					</form>
					<div className="mt-6 text-center">
						Don't have an account? <a className="uk-link" href="#">Sign up</a>
					</div>
				</div>
			</div>
		</div>
	);
};
