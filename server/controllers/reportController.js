const db = require("../config/db");

exports.getReport = (req, res) => {

  const sql = `
SELECT

(SELECT COUNT(*) FROM vehicles) totalVehicles,

(SELECT COUNT(*) FROM drivers) totalDrivers,

(SELECT COUNT(*) FROM trips WHERE status='In Progress') activeTrips,

(SELECT COUNT(*) FROM maintenance_logs WHERE status='In Progress') maintenanceVehicles,

(SELECT IFNULL(SUM(amount),0) FROM expenses) totalExpense,

(SELECT COUNT(*) FROM fuel_logs) fuelLogs
`;

  db.query(sql, (err, result) => {

    if (err)
      return res.status(500).json(err);

    res.json({
      success: true,
      data: result[0],
    });

  });

};