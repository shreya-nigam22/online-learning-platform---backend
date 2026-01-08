const mongoose = require("mongoose");

const SectionSchema = new mongoose.Schema({
    section_title:{
        type:String,
        required:true
    },
    sub_section:[{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"SubSection"
    }]
});

module.exports = mongoose.model("Section",SectionSchema);