const mongoose = require("mongoose");

const SubSectionSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    time_duration :{
        type:String,
        required:true 
    },
    vdo_url :{
        type:String,
        required:true 
    }
 
});

module.exports = mongoose.model("SubSection",SubSectionSchema);