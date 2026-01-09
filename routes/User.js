const express = require("express");
const router = express.Router(); 

const { login, signup, changePassword, sendOTP } = require("../controllers/Auth");
const { resetPasswordToken, resetPassword } = require("../controllers/ResetPassword");

const {auth} = require("../middlewares/auth");
router.post("/login",auth,login);
router.post("/signup",signup);
router.post("/changePassword",auth,changePassword);
router.post("/sendOTP",sendOTP);
router.post("/resetPasswordToken",auth,resetPasswordToken);
router.post("/resetPassword",resetPassword);

module.exports = router;