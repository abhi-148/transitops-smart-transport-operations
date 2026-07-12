const db = require("../config/db");

// GET ALL FUEL LOGS
exports.getFuelLogs = (req, res) => {

  const sql = `
    SELECT
      fuel_logs.*,
      vehicles.registration_number,
      drivers.full_name,
      trips.source,
      trips.destination
    FROM fuel_logs
    JOIN trips
      ON fuel_logs.trip_id = trips.id
    JOIN vehicles
      ON trips.vehicle_id = vehicles.id
    JOIN drivers
      ON trips.driver_id = drivers.id
    ORDER BY fuel_logs.id DESC
  `;

  db.query(sql, (err, result) => {

    if (err)
      return res.status(500).json(err);

    res.json({
      success: true,
      data: result
    });

  });

};


// ADD FUEL LOG
exports.addFuelLog = (req, res) => {

  const {
    trip_id,
    liters,
    cost,
    fuel_date
  } = req.body;

  db.query(
    `INSERT INTO fuel_logs
    (trip_id,liters,cost,fuel_date)
    VALUES(?,?,?,?)`,
    [
      trip_id,
      liters,
      cost,
      fuel_date
    ],
    (err) => {

      if (err)
        return res.status(500).json(err);

      res.json({
        success: true,
        message: "Fuel Log Added Successfully"
      });

    }
  );

};