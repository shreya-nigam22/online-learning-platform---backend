const mongoose = require("mongoose");

const reviewandratingSchema = new mongoose.Schema({
    user:{ 
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    review:{
        type:String,
        required:true
    },
    rating :{
        type:Number,
        required:true
    },
    course : {
        type : mongoose.Types.ObjectId,
        required : true,
        ref : "Course"
    }

});

module.exports = mongoose.model("ReviewAndRating",reviewandratingSchema);