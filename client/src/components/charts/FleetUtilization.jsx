function FleetUtilization({ data }) {

  const total =
    (data.available || 0) +
    (data.onTrip || 0) +
    (data.maintenance || 0);

  const percentage =
    total === 0
      ? 0
      : ((data.onTrip || 0) / total * 100).toFixed(1);

  return (

    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-xl font-bold mb-4">

        Fleet Utilization

      </h2>

      <div className="text-5xl font-bold text-indigo-600">

        {percentage}%

      </div>

      <p className="mt-3 text-gray-500">

        Vehicles Currently On Trip

      </p>

    </div>

  );

}

export default FleetUtilization;