const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    coursename:{
        type:String,
        required:true
    },
    course_desc:{
        type:String,
        required:true
    },
    thumbnail:{
        type:String,
        required:true
    },
    course_content:[{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Section"
    }],
    whatWillYouLearn : {
        type : String
    },
    price:{
        type:Number,
        required:true
    },
    tag:{
        type : [String],
        required:true,
    },
    category:{
        type : mongoose.Types.ObjectId,
        required : true,
        ref : "Category"
    },
    reviewsAndRatings:[{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"ReviewAndRating"
    }],
    instructor:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    studentsEnrolled:[{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    }],
    instructions : {
        type : String
    },
    status : {
        type : String,
        enum : ["draft","published"]
    },
    totalSales : {
        type : Number,
        default : 0  
    }
});

module.exports = mongoose.model("Course",courseSchema);