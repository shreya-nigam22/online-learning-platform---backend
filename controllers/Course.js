const User = require("../models/User");
const Course = require("../models/Course");
const Category = require("../models/Category");
const {uploadImageToCloudinary} = require("../utils/imageUpload");
require("dotenv").config();


exports.createCourse = async(req,res) => {
    try{
        const{courseName,courseDescription,whatYouWillLearn,price,tag} = req.body
        if(!courseName || !courseDescription || !whatYouWillLearn || !price || !tag){
            return res.status(301).json({
                success : false,
                message : "pls fil all the details"
            })
        }
        const thumbnail = req.files.thumbNailImage
        if(!thumbnail){
            return res.status(301).json({
                success : false,
                message : "error in fetching thumbnail"
            })
        }
        const userId = req.user.userId
        const instructorDetails = await User.findById({userId})
        console.log(`instructor details : ${instructorDetails} `)
        if(!instructorDetails){
            return res.status(302).json({
                success : false,
                message : "there is no instructor to the given id"
            })
        }
        const categoryDetails = req.body.tag
        if(!categoryDetails){
            return res.status(302).json({
                success : false,
                message : "bro there is no tag yo the given id"
            })
        }
        const thumbNailImage = await uploadImageToCloudinary(thumbnail,process.env.FOLDER_NAME)
        const newCourse = await Course.create({
            courseName,
            courseDescription,
            instructor:instructorDetails_.id,
            tag:tagDetails._id,
            price,
            whatYouWillLearn,
            thumbnail:thumbNailImage.secure_url
        })
        await User.findByIdAndUpdate(
            {_id:instructorDetails._id},
            {
                $push : {
                    courses : newCourse._id
                }
            },
            {new:true}
        )
        await Category.findByIdAndUpdate(
            {_id:categoryDetails._id},
            {
                $push:{
                    course : newCourse._id
                }
            },
            {new:true}
        )
        return res.status(200).json({
            success : true,
            message : "new course created successfully",
            data : newCourse
        })
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while creating new course",
            data : error.message
        })
    }
}


exports.getAllCourses = async(req,res) => {
    try{
        const showAllCourse = await Course.find({})
        return res.status(200).json({
            success : true,
            message : "all courses fetched successfully",
            data : showAllCourse
        })

    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while creating new course",
            data : error.message
        })
    }
}


exports.getAllCourseDetails = async(req,res) => {
    try{
        const CourseID = req.body;
        if(!CourseID){
            return res.status(301).json({
                success : false,
                message : "pls give the course id"
            }
        )}
        const courseDetails = await Course.find({_id:CourseID}).
                                               populate(
                                                {
                                                    path:"instructor",
                                                    populate:{
                                                        path:"additionalDetails"
                                                    }
                                                }
                                               ).
                                               populate({
                                                path:"studentsEnrolled",
                                                populate:{
                                                    path:"additionalDetails"
                                                }
                                               }).
                                               populate("category").
                                               populate("reviewsAndRatings").
                                               populate({
                                                path:"course_content",
                                                populate:{
                                                    path:"SubSection"
                                                }
                                               }).exec()
        if(!courseDetails){
            return res.status(302).json({
                success : false,
                message : "something went wrong"
            })
        }    
        return res.status(200).json({
            success : true,
            message : "all course details fetched successfully ",
            data : courseDetails
        })                                   
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while fetching the details of the course",
            data : error.message
        })
    }
}