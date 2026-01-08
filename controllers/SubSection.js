const Section = require("../models/Section");
const SubSection = require("../models/SubSection");
const { imageUpload } = require("../utils/imageUpload");
require("dotenv").config;


exports.createSubSection = async(req,res) => {
    try{
        const{sectionID,title,desc,timeduration} = req.body
        const video = req.file.videofile
        if(!sectionID || !title || !desc || !timeduration || !video){
            return res.status(301).json({
                success : false,
                message : "fill the details carefully!!"
            })
        }
        const uploadVideo = await imageUpload(video,process.env.FOLDER_NAME)
        const SubSectionDetails = await SubSection.create({
            title:title,
            desc:desc,
            timeduration:timeduration,
            video:uploadVideo.secure_url
        })
        const updateSection = await Section.findByIdAndUpdate(sectionID,
                                                              {
                                                                $push:{
                                                                       sub_section:SubSectionDetails._id
                                                                }
                                                              },
                                                              {new:true}  
        )
        return res.status(400).json({
            success : true,
            message : "subsection created successfully",
            data : updateSection
        })
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong whole creating subsection",
            data : console.error(error)
        })
    }
}


exports.deleteSubSection = async(req,res) => {
    try{
        const {subSectionID} = req.body
        if(!subSectionID){
            return res.status(301).json({
                success : false ,
                message : "didnt got the subsection"
            })
        }
        await SubSection.findByIdAndDelete({subSectionID})
        return res.status(200).json({
            success : true,
            message : "deleted successfully!!"
        })
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "somethimng went wrong while deleting the subsection",
            data : console.error(error)
        })
    }
}


exports.updateSubSection = async(req,res) => {
    try{
        const {subSectionID,title,desc,video,timeduration} = req.body
        if(!title || !desc || !video || !timeduration || !subSectionID){
            return res.status(301).json({
                success : false,
                message : "fill the details carefully",
            })
        }
        const updatedSection = await SubSection.findByIdAndUpdate({_id:subSectionID},
                                                                  {
                                                                    title:title,
                                                                    desc:desc,
                                                                    video:video,
                                                                    timeduration:timeduration
                                                                  },
                                                                  {new:true}
                                                                )
        return res.status(200).json({
            success : true,
            message : "updated successfully",
            data : updatedSection
        })
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "somethimng went wrong while updating the subsection",
            data : console.error(error)
        })
    }
}