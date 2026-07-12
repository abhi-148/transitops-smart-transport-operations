const express = require("express");

const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const controller = require("../controllers/expenseController");

router.get("/", auth, controller.getExpenses);
router.post("/", auth, controller.createExpense);

module.exports = router;