const Course = require("../models/Course");
const User = require("../models/User");
const {instance} = require("../config/razorpay");
const mailsender = require("../utils/mailsender");
const {courseEnrollmentEmail} = require("../mail/templates/courseEnrollmentEmail");
const { default: mongoose } = require("mongoose");


exports.capturePayment = async(req,res) => {
    const uid = req.user.id;
    const CourseID = req.body;
    if(!CourseID){
        return res.status(301).json({
            success : false,
            message : "fill the details"
        })
    }
    const courseDetails = await Course.findById(CourseID);
    const userDetails = await User.findById(uid);
    if(!courseDetails || !userDetails){
        return res.status(301).json({
            success : false,
            message : "ids are incorrect, please check"
        })
    }
    const UserID = new mongoose.Types.ObjectId(uid);
    if(courseDetails.studentsEnrolled.includes(UserID)){
        return res.status(302).json({
            success : false,
            message : "student is already enrolled for the course"
        })
    }
    const amount = courseDetails.price;
    const currency = "INR";
    const options = {
        amount : amount*100,
        currency,
        reciept : Math.random(Date.now()).toString(),
        notes : {
            CourseID : courseDetails._id,
            uid
        }
    }
    try{
        const paymentResponse = await instance.orders.create(options);
        console.log(paymentResponse);
        return res.status(200).json({
            success : true,
            UserID : userDetails._id,
            CourseID : courseDetails._id,
            courseName : courseDetails.coursename,
            courseDesc : courseDetails.course_desc,
            thumbnail : courseDetails.thumbnail,
            orderID : paymentResponse._id,
            amount : paymentResponse.amount,
            currency : paymentResponse.currency
        })
    }
    catch(error){
        return res.status(304).json({
            success : false,
            message : "something went wrong while creating your order of the payment",
            data : console.error(error)
        })
    }
}


exports.verifySignature = async(req,res) => {
        const webhookSecret = "12345678";
        const signature = req.headers["x-razorpay-signature"];
        const shasum = crypto.createHmac("sha256",webhookSecret);
        shasum.update(JSON.stringify(req.body));
        const digest = shasum.digest("hex");
        if(signature === digest){
            console.log("payment is authorized!!")
            const {UserID,CourseID } = req.body.payload.payment.entity.notes;
        try{
            const enrolledCourse = await Course.findByIdAndUpdate({_id : CourseID},
                                                                  {$push : {
                                                                    studentsEnrolled:UserID},
                                                                   $inc:{
                                                                    totalSales:1}
                                                                   },
                                                                  {new : true}
                                                                )
            if(!enrolledCourse){
                return res.status(301).json({
                    success : false,
                    message : "course not found"
                })
            }
            console.log(enrolledCourse)    
            
            const enrolledStudent = await User.findByIdAndUpdate({_id:UserID},
                                                                 {$push:{courses:CourseID}},
                                                                 {new : true})
            if(!enrolledStudent){
                return res.status(301).json({
                    success : false,
                    message : "student not found"
                })
            }
            console.log(enrolledStudent);
            const emailResponse = await mailsender(
                                        enrolledStudent.email,
                                        "congratulations!!",
                                        "you are successfully enrolled in the course,hope we will meet your expectations"
            )
            if(!emailResponse){
                return res.status(301).json({
                    success : false,
                    message : "cant send email"
                });
            }
            console.log(emailResponse);
            return res.status(200).json({
                success : true,
                message : "payment successfully authorized and course added",
            });
        }
        catch(error){
            return res.status(500).json({
                success : false,
                message : "something went wrong while fetching your payment",
                data : console.error(error)
            })
        }
    }
    else{
        return res.status(400).json({
            success : false,
            message : "something went wrong" 
        })
    }
}