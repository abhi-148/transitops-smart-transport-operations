const db = require("../config/db");

// GET ALL DOCUMENTS
exports.getDocuments = (req, res) => {

  const sql = `
    SELECT
      vehicle_documents.*,
      vehicles.registration_number,
      vehicles.vehicle_name
    FROM vehicle_documents
    JOIN vehicles
      ON vehicle_documents.vehicle_id = vehicles.id
    ORDER BY vehicle_documents.id DESC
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


// UPLOAD DOCUMENT
exports.uploadDocument = (req, res) => {

  const {
    vehicle_id,
    document_type
  } = req.body;

  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No file uploaded"
    });
  }

  db.query(
    `INSERT INTO vehicle_documents
    (vehicle_id, document_type, file_name)
    VALUES (?,?,?)`,
    [
      vehicle_id,
      document_type,
      req.file.filename
    ],
    (err) => {

      if (err)
        return res.status(500).json(err);

      res.json({
        success: true,
        message: "Document Uploaded Successfully"
      });

    }
  );

};


// DELETE DOCUMENT
exports.deleteDocument = (req, res) => {

  db.query(
    "DELETE FROM vehicle_documents WHERE id=?",
    [req.params.id],
    (err) => {

      if (err)
        return res.status(500).json(err);

      res.json({
        success: true,
        message: "Document Deleted Successfully"
      });

    }
  );

};