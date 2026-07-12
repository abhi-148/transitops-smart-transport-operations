const nodemailer = require("nodemailer");
const db = require("../config/db");

exports.sendLicenseReminder = (req, res) => {

  db.query(
    `SELECT * FROM drivers
     WHERE license_expiry <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)`,
    async (err, drivers) => {

      if (err) return res.status(500).json(err);

      if (drivers.length === 0) {
        return res.json({
          success: true,
          message: "No driver license expiring within 30 days."
        });
      }

      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      try {

        for (const driver of drivers) {

          if (!driver.email) continue;

          await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: driver.email,
            subject: "TransitOps - Driver License Reminder",
            html: `
              <h2>Hello ${driver.full_name},</h2>

              <p>Your driving license will expire on:</p>

              <h3>${new Date(driver.license_expiry).toLocaleDateString()}</h3>

              <p>Please renew your license before expiry.</p>

              <br>

              <b>TransitOps Smart Transport Platform</b>
            `
          });

        }

        res.json({
          success: true,
          message: "License reminder emails sent successfully."
        });

      } catch (error) {

        res.status(500).json(error);

      }

    }
  );

};