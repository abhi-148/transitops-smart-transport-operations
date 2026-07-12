import { useEffect, useState } from "react";
import { FaMoon, FaSun, FaBars } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Navbar({ toggleSidebar }) {
  const navigate = useNavigate();

  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {

    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

  }, [dark]);

  return (

   <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-40">
<div className="flex items-center gap-4">

  <button
    onClick={toggleSidebar}
    className="lg:hidden text-2xl"
  >
    <FaBars />
  </button>

  <h2 className="text-2xl font-bold">
    Dashboard
  </h2>

</div>

      <div className="flex items-center gap-5">

        {/* Dark Mode */}

        <button
          onClick={() => setDark(!dark)}
          className="text-xl hover:text-indigo-600 transition"
        >
          {dark ? <FaSun /> : <FaMoon />}
        </button>

        {/* Profile */}

        <div
          onClick={() => navigate("/profile")}
          className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg transition"
        >

          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
              user?.full_name || "Admin"
            )}&background=4F46E5&color=fff&size=128`}
            alt="Profile"
            className="w-11 h-11 rounded-full"
          />

          <div>

            <h3 className="font-semibold text-gray-800">
              {user?.full_name}
            </h3>

            <p className="text-xs text-gray-500">
              {user?.role_name}
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Navbar;