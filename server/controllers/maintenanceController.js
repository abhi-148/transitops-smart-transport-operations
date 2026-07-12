const db = require("../config/db");

// GET
exports.getMaintenance = (req, res) => {

    db.query(
        `SELECT
        maintenance_logs.*,
        vehicles.registration_number,
        vehicles.vehicle_name
        FROM maintenance_logs
        JOIN vehicles
        ON maintenance_logs.vehicle_id=vehicles.id
        ORDER BY maintenance_logs.id DESC`,
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                success: true,
                data: result
            });

        });

};

// CREATE
exports.createMaintenance = (req, res) => {

    const {
        vehicle_id,
        maintenance_type,
        description,
        cost,
        maintenance_date
    } = req.body;

    db.query(
        `INSERT INTO maintenance_logs
(vehicle_id,maintenance_type,description,cost,maintenance_date,status)
VALUES(?,?,?,?,?,'In Progress')`,
        [
            vehicle_id,
            maintenance_type,
            description,
            cost,
            maintenance_date
        ],
        (err) => {

            if (err)
                return res.status(500).json(err);

            db.query(
                "UPDATE vehicles SET status='Maintenance' WHERE id=?",
                [vehicle_id]
            );

            res.json({
                success: true,
                message: "Maintenance Started"
            });

        });

};