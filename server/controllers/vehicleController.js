const db = require("../config/db");

// GET All Vehicles
exports.getVehicles = (req, res) => {
  db.query(
    "SELECT * FROM vehicles ORDER BY id DESC",
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        data: result,
      });
    }
  );
};

// GET Single Vehicle
exports.getVehicleById = (req, res) => {
  db.query(
    "SELECT * FROM vehicles WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        data: result[0],
      });
    }
  );
};

// CREATE Vehicle
exports.createVehicle = (req, res) => {
  const {
    registration_number,
    vehicle_name,
    vehicle_type,
    load_capacity,
    odometer,
    purchase_cost,
    status,
  } = req.body;

  db.query(
    `INSERT INTO vehicles
(registration_number,vehicle_name,vehicle_type,load_capacity,odometer,purchase_cost,status)
VALUES(?,?,?,?,?,?,?)`,
    [
      registration_number,
      vehicle_name,
      vehicle_type,
      load_capacity,
      odometer,
      purchase_cost,
      status,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Vehicle Added Successfully",
      });
    }
  );
};

// UPDATE Vehicle
exports.updateVehicle = (req, res) => {
  const {
    registration_number,
    vehicle_name,
    vehicle_type,
    load_capacity,
    odometer,
    purchase_cost,
    status,
  } = req.body;

  db.query(
    `UPDATE vehicles SET
registration_number=?,
vehicle_name=?,
vehicle_type=?,
load_capacity=?,
odometer=?,
purchase_cost=?,
status=?
WHERE id=?`,
    [
      registration_number,
      vehicle_name,
      vehicle_type,
      load_capacity,
      odometer,
      purchase_cost,
      status,
      req.params.id,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Vehicle Updated Successfully",
      });
    }
  );
};

// DELETE Vehicle
exports.deleteVehicle = (req, res) => {
  db.query(
    "DELETE FROM vehicles WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Vehicle Deleted Successfully",
      });
    }
  );
};