const db = require("../config/db");

// GET Trips
exports.getTrips = (req, res) => {

    const sql = `
    SELECT
        trips.*,
        vehicles.vehicle_name,
        vehicles.registration_number,
        drivers.full_name
    FROM trips
    JOIN vehicles
        ON trips.vehicle_id=vehicles.id
    JOIN drivers
        ON trips.driver_id=drivers.id
    ORDER BY trips.id DESC
    `;

    db.query(sql,(err,result)=>{

        if(err)
            return res.status(500).json(err);

        res.json({
            success:true,
            data:result
        });

    });

};



// CREATE TRIP

// CREATE TRIP

exports.createTrip = (req, res) => {

  const {
    vehicle_id,
    driver_id,
    source,
    destination,
    cargo_weight,
    distance_km,
    start_date
  } = req.body;

  // Check Vehicle
  db.query(
    "SELECT * FROM vehicles WHERE id=?",
    [vehicle_id],
    (err, vehicleResult) => {

      if (err) return res.status(500).json(err);

      if (vehicleResult.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Vehicle Not Found"
        });
      }

      const vehicle = vehicleResult[0];

      if (vehicle.status !== "Available") {
        return res.status(400).json({
          success: false,
          message: "Vehicle is not Available"
        });
      }

      if (Number(cargo_weight) > Number(vehicle.load_capacity)) {
        return res.status(400).json({
          success: false,
          message: "Cargo exceeds vehicle capacity"
        });
      }

      // Check Driver
      db.query(
        "SELECT * FROM drivers WHERE id=?",
        [driver_id],
        (err, driverResult) => {

          if (err) return res.status(500).json(err);

          if (driverResult.length === 0) {
            return res.status(404).json({
              success: false,
              message: "Driver Not Found"
            });
          }

          const driver = driverResult[0];

          if (driver.status !== "Available") {
            return res.status(400).json({
              success: false,
              message: "Driver is not Available"
            });
          }

          const today = new Date();
          const expiry = new Date(driver.license_expiry);

          if (expiry < today) {
            return res.status(400).json({
              success: false,
              message: "Driver License Expired"
            });
          }

          // Create Trip
          db.query(
            `INSERT INTO trips
            (vehicle_id,driver_id,source,destination,cargo_weight,distance_km,start_date,status)
            VALUES(?,?,?,?,?,?,?,'In Progress')`,
            [
              vehicle_id,
              driver_id,
              source,
              destination,
              cargo_weight,
              distance_km,
              start_date
            ],
            (err) => {

              if (err)
                return res.status(500).json(err);

              db.query(
                "UPDATE vehicles SET status='On Trip' WHERE id=?",
                [vehicle_id]
              );

              db.query(
                "UPDATE drivers SET status='On Trip' WHERE id=?",
                [driver_id]
              );

              res.json({
                success: true,
                message: "Trip Created Successfully"
              });

            }
          );

        }
      );

    }
  );

};

// COMPLETE TRIP
exports.completeTrip = (req, res) => {
  const tripId = req.params.id;

  db.query(
    "SELECT * FROM trips WHERE id=?",
    [tripId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Trip Not Found",
        });
      }

      const trip = result[0];

      db.query(
        "UPDATE trips SET status='Completed' WHERE id=?",
        [tripId]
      );

      db.query(
        "UPDATE vehicles SET status='Available' WHERE id=?",
        [trip.vehicle_id]
      );

      db.query(
        "UPDATE drivers SET status='Available' WHERE id=?",
        [trip.driver_id]
      );

      res.json({
        success: true,
        message: "Trip Completed Successfully",
      });
    }
  );
};