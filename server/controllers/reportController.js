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

exports.getChartData = (req, res) => {

  const sql = `
SELECT

SUM(CASE WHEN status='Available' THEN 1 ELSE 0 END) available,

SUM(CASE WHEN status='On Trip' THEN 1 ELSE 0 END) onTrip,

SUM(CASE WHEN status='Maintenance' THEN 1 ELSE 0 END) maintenance

FROM vehicles
`;

  db.query(sql, (err, vehicleResult) => {

    if (err)
      return res.status(500).json(err);

    db.query(
      `
SELECT

SUM(CASE WHEN expense_type='Fuel' THEN amount ELSE 0 END) fuel,

SUM(CASE WHEN expense_type='Repair' THEN amount ELSE 0 END) maintenanceExpense,

SUM(CASE WHEN expense_type='Other' THEN amount ELSE 0 END) other

FROM expenses
`,
      (err2, expenseResult) => {

        if (err2)
          return res.status(500).json(err2);

     res.json({
  success: true,
  data: {
    available: Number(vehicleResult[0].available) || 0,
    onTrip: Number(vehicleResult[0].onTrip) || 0,
    maintenance: Number(vehicleResult[0].maintenance) || 0,

    fuel: Number(expenseResult[0].fuel) || 0,
    maintenanceExpense:
      Number(expenseResult[0].maintenanceExpense) || 0,
    other: Number(expenseResult[0].other) || 0,
  },
});

      }
    );

  });

};