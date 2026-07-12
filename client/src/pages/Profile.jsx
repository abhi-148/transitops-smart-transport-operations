import { useContext } from "react";
import MainLayout from "../layouts/MainLayout";
import { AuthContext } from "../context/AuthContext";

function Profile() {

  const { user } = useContext(AuthContext);

  return (

    <MainLayout>

      <div className="max-w-3xl mx-auto">

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <div className="flex items-center gap-6">

            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                user?.full_name || "Admin"
              )}&background=4F46E5&color=fff&size=150`}
              alt="Profile"
              className="w-28 h-28 rounded-full border-4 border-indigo-500"
            />

            <div>

              <h1 className="text-3xl font-bold">
                {user?.full_name}
              </h1>

              <p className="text-gray-500 mt-1">
                {user?.email}
              </p>

              <span className="inline-block mt-3 bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full">
                {user?.role_name}
              </span>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-6 mt-10">

            <div className="border rounded-xl p-5">

              <h3 className="text-gray-500">
                User ID
              </h3>

              <p className="text-xl font-semibold">
                {user?.id}
              </p>

            </div>

            <div className="border rounded-xl p-5">

              <h3 className="text-gray-500">
                Status
              </h3>

              <p className="text-green-600 font-semibold">
                Active
              </p>

            </div>

            <div className="border rounded-xl p-5">

              <h3 className="text-gray-500">
                Role
              </h3>

              <p className="font-semibold">
                {user?.role_name}
              </p>

            </div>

            <div className="border rounded-xl p-5">

              <h3 className="text-gray-500">
                Login Email
              </h3>

              <p className="font-semibold">
                {user?.email}
              </p>

            </div>

          </div>

        </div>

      </div>

    </MainLayout>

  );

}

export default Profile;