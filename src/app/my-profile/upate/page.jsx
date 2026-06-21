export default function UpdateProfile() {
  return (
    <div className="min-h-screen flex justify-center items-center">

      <div className="card bg-base-100 shadow-xl w-full max-w-md">

        <div className="card-body">

          <h2 className="text-3xl font-bold text-center">
            Update Profile
          </h2>

          <input
            type="text"
            placeholder="Name"
            className="input input-bordered"
          />

          <input
            type="text"
            placeholder="Photo URL"
            className="input input-bordered"
          />

          <button className="btn btn-primary">
            Update Information
          </button>

        </div>

      </div>

    </div>
  );
}