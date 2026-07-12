const express=require("express");

const router=express.Router();

const auth=require("../middlewares/authMiddleware");

const controller=require("../controllers/maintenanceController");

router.get("/",auth,controller.getMaintenance);

router.post("/",auth,controller.createMaintenance);
router.put(
  "/:id/complete",
  auth,
  controller.completeMaintenance
);

module.exports=router;