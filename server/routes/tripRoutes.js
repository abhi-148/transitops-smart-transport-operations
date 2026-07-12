const express=require("express");

const router=express.Router();

const tripController=require("../controllers/tripController");

const auth=require("../middlewares/authMiddleware");

router.get("/",auth,tripController.getTrips);

router.post("/",auth,tripController.createTrip);
router.put("/:id/complete", auth, tripController.completeTrip);

module.exports=router;