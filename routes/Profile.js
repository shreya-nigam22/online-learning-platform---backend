const express = require("express");
const router = express.Router();

const { updateProfile, deleteAccount } = require("../controllers/Profile");
const { createReview, getAllRatings, getAverageRating } = require("../controllers/ReviewAndRating");
const {auth,isAdmin,isStudent,isInstructor} = require("../middlewares/auth");

router.put("/updateProfile",auth,updateProfile);
router.delete("/deleteProfile",auth,deleteAccount);
router.post("/createReview",auth,isStudent,createReview);
router.get("/getAllRatings",getAllRatings);
router.get("/getAverageRating",getAverageRating);

module.exports = router;

