const mongoose = require("mongoose");

const userschema = new mongoose.Schema({
    firstname:{
        type: String,
        required : true,
        trim:true
    },
    lastname: {
        type: String,
        required: true,
        trim:true
    },
    email:{
        type:String,
        required: true,
    },
    password:{
        type:String,
        trim: true
    },
    accountType:{
        type:String,
        enum:["Admin","Student","Istructor"],
        required:true
    },
    active : {
        type : Boolean,
        default : true
    },
    approved : {
        type : Boolean,
        default : true
    },
    additionaldetails:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Profile"
    },
    courses:[{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Course"
    }],
    courseprogress:[{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"CourseProgress"
    }],
    image:{
        type:String,
        required:true
    },
    token:{
        type : String
    },
    resetPasswordExpires:{
        type : Date
    }
    },
    {timestamps : true}
);

module.exports = mongoose.model("User",userschema);