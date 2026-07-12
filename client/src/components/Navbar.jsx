import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

function Navbar() {

  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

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
    <div className="bg-white shadow-md p-5 flex justify-between items-center">

      <h2 className="text-2xl font-bold">
        Dashboard
      </h2>

      <div className="flex items-center gap-5">

        <button
          onClick={() => setDark(!dark)}
          className="text-xl"
        >
          {dark ? <FaSun /> : <FaMoon />}
        </button>

        <div className="font-semibold">
          Welcome Admin 👋
        </div>

      </div>

    </div>
  );
}

export default Navbar;