const Course = require("../models/Course");
const Section = require("../models/Section");
const Section = require("../models/Section");

exports.createSection = async (req,res) => {
    try{
        const {sectionName,courseID} = req.body
        if(!sectionName || !courseID) {
            return res.status(301).json({
                success : false,
                message : "bhai fill the details "
            })
        }
        const newSection = await Section.create({sectionName})
        const updatedCourseDetails = await Course.findByIdAndUpdate(courseID,
                                                               {
                                                                $push : {
                                                                    sections : newSection._id
                                                                }
                                                                },
                                                                {new : true}
                                                                ).populate("sections")
                                                                 .exec()
        return res.status(200).json({
            success : true,
            message : "section created successfully!!",
            data : updatedCourseDetails
        })
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while creating sections",
            data : console.error(error)
        })
    }
}


exports.updateSection = async(req,res) => {
    try{
        const {sectionName,sectionID} = req.body
        if(!sectionName || !sectionID){
            return res.status(301).json({
                success : false,
                message : "fill the details carefully!!"
            })
        }
        const newSection = await Section.findByIdAndUpdate(sectionID,{sectionName},{new:true})
        return res.status(200).json({
            success : true,
            message : "section is updated successfully!!",
            data : newSection
        })
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while updating ",
            data : console.error(error)
        })
    }
}


exports.deleteSection = async(req,res) => {
    try{
        const {sectionID} = req.body
        if(!sectionID){
            return res.status(301).json({
                success : false,
                message : "didn't got the sectionID",
            })
        }
        const deleted = await Section.findByIdAndDelete({sectionID})
        return res.status(200).json({
            success : true,
            message : "deleted successfully!",
            data : deleted
        })
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while deleting",
            data : console.error(error)
        })
    }
}