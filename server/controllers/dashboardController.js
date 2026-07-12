const db = require("../config/db");

exports.getDashboardStats = async (req, res) => {

    try {

       const queries = {
    totalVehicles:
        "SELECT COUNT(*) AS total FROM vehicles",

    totalDrivers:
        "SELECT COUNT(*) AS total FROM drivers",

    activeTrips:
        "SELECT COUNT(*) AS total FROM trips WHERE status='In Progress'",

    availableVehicles:
        "SELECT COUNT(*) AS total FROM vehicles WHERE status='Available'",

    driversOnDuty:
        "SELECT COUNT(*) AS total FROM drivers WHERE status='On Trip'",

    maintenanceVehicles:
        "SELECT COUNT(*) AS total FROM vehicles WHERE status='Maintenance'",

    fuelLogs:
        "SELECT COUNT(*) AS total FROM fuel_logs",

    totalExpenses:
        "SELECT IFNULL(SUM(amount),0) AS total FROM expenses",
};
        const result = {};

        for (const key in queries) {

            const data = await new Promise((resolve, reject) => {

                db.query(queries[key], (err, rows) => {

                    if (err) reject(err);

                    else resolve(rows);

                });

            });

            result[key] = data[0].total;

        }

        res.json({
            success: true,
            data: result
        });

    }

    catch (err) {

        res.status(500).json(err);

    }

};