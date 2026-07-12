const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

// Create Default Admin (Run Only Once)
exports.seedAdmin = async (req, res) => {
  try {
    const password = await bcrypt.hash("Admin@123", 10);

    db.query(
      `SELECT * FROM users WHERE email=?`,
      ["admin@transitops.com"],
      (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.length > 0) {
          return res.json({
            success: true,
            message: "Admin already exists",
          });
        }

        db.query(
          `INSERT INTO users
          (role_id,full_name,email,password,phone)
          VALUES(?,?,?,?,?)`,
          [
            1,
            "System Administrator",
            "admin@transitops.com",
            password,
            "9999999999",
          ],
          (err2) => {
            if (err2) return res.status(500).json(err2);

            res.json({
              success: true,
              message: "Admin Created Successfully",
            });
          }
        );
      }
    );
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.login = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { email, password } = req.body;

    db.query(
      `SELECT users.*, roles.role_name
       FROM users
       JOIN roles ON users.role_id = roles.id
       WHERE email = ?`,
      [email],
      async (err, result) => {
        if (err) {
          console.log("DB ERROR:", err);
          return res.status(500).json(err);
        }

        console.log("RESULT:", result);

        if (result.length === 0) {
          return res.status(401).json({
            success: false,
            message: "Invalid Credentials",
          });
        }

        const user = result[0];

        console.log("HASH:", user.password);

        const match = await bcrypt.compare(password, user.password);

        console.log("MATCH:", match);

        if (!match) {
          return res.status(401).json({
            success: false,
            message: "Invalid Credentials",
          });
        }

        const token = jwt.sign(
          {
            id: user.id,
            role: user.role_name,
          },
          process.env.JWT_SECRET,
          { expiresIn: "1d" }
        );

        res.json({
          success: true,
          token,
          user,
        });
      }
    );
  } catch (error) {
    console.log("LOGIN ERROR:", error);
    return res.status(500).json(error);
  }
};