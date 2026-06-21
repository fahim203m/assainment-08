"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const image = form.image.value;
    const password = form.password.value;

    console.log({
      name,
      email,
      image,
      password,
    });

    alert("Check browser console (F12)");

    form.reset();
  };

  return (
    <div className="min-h-screen bg-base-200 flex justify-center items-center p-5">
      <div className="card w-full max-w-lg bg-base-100 shadow-2xl">
        <div className="card-body">
          <h2 className="text-center text-4xl font-bold">
            Create Account
          </h2>

          <p className="text-center text-gray-500">
            Join TileNest Today
          </p>

          <form
            onSubmit={handleRegister}
            className="space-y-4"
          >
            <input
              name="name"
              type="text"
              placeholder="Full Name"
              className="input input-bordered w-full"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              className="input input-bordered w-full"
              required
            />

            <input
              name="image"
              type="text"
              placeholder="Photo URL"
              className="input input-bordered w-full"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              className="input input-bordered w-full"
              required
            />

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? "Loading..." : "Register"}
            </button>
          </form>

          <p className="text-center">
            Already have account?

            <Link
              href="/login"
              className="text-primary ml-2"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}