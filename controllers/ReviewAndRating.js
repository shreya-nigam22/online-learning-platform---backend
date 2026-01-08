const User = require("../models/User");
const Course = require("../models/Course");
const ReviewAndRating = require("../models/ReviewAndRating");
const { default: mongoose } = require("mongoose");


exports.createReview = async(req,res) => {
    try{
        const UserID = req.user.id;
        const {CourseID,review,rating} = req.body;
        if(!CourseID || !review || !rating){
            return res.status(301).json({
                success : false,
                message : "fill the details properly"
            })
        }
        const courseDetails = await Course.findOne({_id:CourseID},
                                                   {studentsEnrolled:{$elemMatch : {$eq:UserID}}
                                                }   
        )
        if(!courseDetails){
            return res.status(302).json({
                success : false,
                message : "student is not enrolled in the respective course"
            })
        }
        const alreadyReviewed = await ReviewAndRating.findOne({
                                                              user:UserID,
                                                              course:CourseID
                                                            }
        )
        if(alreadyReviewed){
            return res.status(304).json({
                success : false,
                message : "user has already reviewed the course"
            })
        }
        const reviewandrating = await ReviewAndRating.create({
                                                            review,rating,
                                                            user : UserID,
                                                            course : CourseID
        })
        const updatedCourseDetails = await Course.findOneAndUpdate({_id:CourseID},
                                                                    {
                                                                      $push:{
                                                                              reviewsAndRatings : reviewandrating._id
                                                                            }
                                                                    },
                                                                    {new : true}          
        )
        console.log(updatedCourseDetails);
        return res.status(200).json({
            success : true,
            message : "review and rating successfully",
            data : reviewandrating
        })
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while creating",
            data : error.message
        })
    }
}


exports.getAverageRating = async(req,res) => {
    try{
        const CourseID = req.body.CourseID;
        const result = await ReviewAndRating.aggregate([
            {
                $match:{
                    course : new mongoose.Types.ObjectId(CourseID)
                }
            },
            {
                $group:{
                    _id:null,
                    averageRating : {$avg : "$rating"}
                }
            }
        ])
        if(result > 0){
            return res.status(200).json({
                success : true,
                message : "found the avg rating successfully",
                averageRating : result[0].averageRating
            })
        }
        return res.status(304).json({
            success : false,
            message : " average rating is 0 in this case as no one rated it yet",
            averageRating : 0
        })

    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while finding avg rating",
            data : error.message
        })
    }
}


exports.getAllRatings = async(req,res) => {
    try{
        const allReviews = await ReviewAndRating.find({})
                                                .populate({
                                                    path:"course",
                                                    select : "corseName"
                                                })
                                                .populate({
                                                    path:"user",
                                                    select:"firstname lastname email image"
                                                })
                                                .exect()
        if(!allReviews){
            return res.status(304).json({
                success : false,
                message : "cant fetch the reviews"
            })
        }  
        return res.status(200).json({
            success : true,
            message : "successfully fetched all the reviews",
            data : allReviews
        })                                      
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while fetching all reviews",
            data : error.message
        })
    }
}