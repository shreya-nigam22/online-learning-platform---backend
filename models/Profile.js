const mongoose = require("mongoose");

const profileschema = new mongoose.Schema({
    gender:{
        type:String,
        required:true
    },
    bio:{
        type:String,
        trim:true
    },
    number:{
        type:Number,
        required:true
    },
    dob:{
        type:Number,
        required:true
    }
});

module.exports = mongoose.model("Profile",profileschema);