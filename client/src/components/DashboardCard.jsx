function DashboardCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">

      <div className="flex items-center justify-between">

        <h3 className="text-gray-500 text-sm font-medium flex items-center gap-2">
          <span className="text-2xl">
            {icon}
          </span>

          {title}
        </h3>

      </div>

      <h1 className="text-4xl font-bold text-indigo-600 mt-5">
        {value}
      </h1>

    </div>
  );
}

export default DashboardCard;