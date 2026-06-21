export default function MyProfile() {
  return (
    <div className="min-h-screen flex justify-center items-center">

      <div className="card bg-base-100 shadow-xl w-96">

        <div className="card-body">

          <div className="avatar justify-center">
            <div className="w-24 rounded-full">
              <img
                src="https://i.pravatar.cc/150"
                alt="profile"
              />
            </div>
          </div>

          <h2 className="text-center text-2xl font-bold">
            User Name
          </h2>

          <p className="text-center">
            user@email.com
          </p>

        </div>

      </div>

    </div>
  );
}