import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-base-200 flex justify-center items-center p-5">

      <div className="card w-full max-w-md bg-base-100 shadow-2xl">

        <div className="card-body">

          <h2 className="text-center text-4xl font-bold">
            Welcome Back
          </h2>

          <p className="text-center text-gray-500">
            Login To Continue
          </p>

          <input
            type="email"
            placeholder="Email"
            className="input input-bordered"
          />

          <input
            type="password"
            placeholder="Password"
            className="input input-bordered"
          />

          <button className="btn btn-primary w-full">
            Login
          </button>

          <p className="text-center">

            New User?

            <Link
              href="/register"
              className="text-primary ml-2"
            >
              Register
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}