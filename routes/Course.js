const express = require("express");
const router = express.Router();

const { createCourse, getAllCourses, getAllCourseDetails } = require("../controllers/Course");
const { createCategory, FetchAllCategories, categoryPageDetails } = require("../controllers/Category");
const { createSection, updateSection, deleteSection } = require("../controllers/Section");
const { createSubSection, updateSubSection, deleteSubSection } = require("../controllers/SubSection");
const {auth,isStudent,isAdmin,isInstructor} = require("../middlewares/auth");

router.post("/createCourse",auth,isInstructor,isAdmin,createCourse);
router.get("/getAllCourses",getAllCourses);
router.get("/getALLcourseDetails",getAllCourseDetails);
router.post("/createCategory",auth,isInstructor,isAdmin,createCategory);
router.get("/fetchAllCategories",FetchAllCategories);
router.get("/categoryPageDetails",categoryPageDetails);
router.post("/createSection",auth,isInstructor,createSection);
router.put("/updateSection",auth,isInstructor,isAdmin,updateSection);
router.delete("/deleteSection",auth,isInstructor,isAdmin,deleteSection);
router.post("/createSubSection",auth,isInstructor,isAdmin,createSubSection);
router.put("/updateSubSection",auth,isInstructor,isAdmin,updateSubSection);
router.delete("/deleteSubSection",auth,isInstructor,isAdmin,deleteSubSection);


module.exports = router;