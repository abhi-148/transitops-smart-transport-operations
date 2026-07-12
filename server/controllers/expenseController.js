const db = require("../config/db");

// GET Expenses
exports.getExpenses = (req, res) => {
  db.query(
    `SELECT expenses.*, trips.id AS trip_number
     FROM expenses
     LEFT JOIN trips ON expenses.trip_id = trips.id
     ORDER BY expenses.id DESC`,
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        data: result,
      });
    }
  );
};

// CREATE Expense
exports.createExpense = (req, res) => {
  const {
    trip_id,
    expense_type,
    amount,
    description,
    expense_date,
  } = req.body;

  db.query(
    `INSERT INTO expenses
    (trip_id,expense_type,amount,description,expense_date)
    VALUES(?,?,?,?,?)`,
    [
      trip_id,
      expense_type,
      amount,
      description,
      expense_date,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Expense Added Successfully",
      });
    }
  );
};