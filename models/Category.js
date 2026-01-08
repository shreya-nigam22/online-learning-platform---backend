const mongoose = require("mongoose");

const tagSchema = new mongoose.Schema({
    name:{ 
        type:String,
        required:true
    },
    desc:{
        type:String,
        required:true
    },
    course :[{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Course"
    }],

});

module.exports = mongoose.model("Tag",tagSchema);