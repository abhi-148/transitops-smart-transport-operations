const db = require("../config/db");

// GET All Drivers
exports.getDrivers = (req, res) => {
  db.query("SELECT * FROM drivers ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      success: true,
      data: result,
    });
  });
};

// CREATE Driver
exports.createDriver = (req, res) => {
  const {
    full_name,
    license_number,
    license_expiry,
    phone,
    safety_score,
    status,
  } = req.body;

  db.query(
    `INSERT INTO drivers
(full_name,license_number,license_expiry,phone,safety_score,status)
VALUES(?,?,?,?,?,?)`,
    [
      full_name,
      license_number,
      license_expiry,
      phone,
      safety_score,
      status,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Driver Added Successfully",
      });
    }
  );
};

// UPDATE Driver
exports.updateDriver = (req, res) => {
  const {
    full_name,
    license_number,
    license_expiry,
    phone,
    safety_score,
    status,
  } = req.body;

  db.query(
    `UPDATE drivers SET
full_name=?,
license_number=?,
license_expiry=?,
phone=?,
safety_score=?,
status=?
WHERE id=?`,
    [
      full_name,
      license_number,
      license_expiry,
      phone,
      safety_score,
      status,
      req.params.id,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Driver Updated Successfully",
      });
    }
  );
};

// DELETE Driver
exports.deleteDriver = (req, res) => {
  db.query(
    "DELETE FROM drivers WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Driver Deleted Successfully",
      });
    }
  );
};