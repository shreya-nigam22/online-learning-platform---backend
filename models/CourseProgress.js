const mongoose = require("mongoose");

const courseprogressSchema = new mongoose.Schema({
  courseid:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Course"
  },
  courseVedieo:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"SubSection"
  }
});

module.exports = mongoose.model("CourseProgress",courseprogressSchema);