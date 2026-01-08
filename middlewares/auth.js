const jwt = require("jsonwebtoken")
require("dotenv").config()
const User = require("../models/User")


exports.auth = async (req,res,next) => {
    try{
        const token = req.body.token 
                      || req.cookie.token 
                      || req.header("Authorisation").replace("Bearer"," ")
        if(!token){
            return res.stauts(401).json({
                success : false,
                message : "not able to fetch token",
            })
        }  
        try{
            const decode = await jwt.verify(token,process.env.JWT_SECRET)
            console.log(decode)
            req.user = decode
        }
        catch(error){
            console.log(error)
        }
        next();
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong!",
            data : console.error(error)
        })
    }
}

exports.isStudent = async (req,res,next) => {
    try{
        if(req.user.accountType != "Student"){
            return res.status(402).json({
                success : false,
                message : "this is only for Student!"
            })
        }
        next();
    }
    catch(error){
        return res.status(401).json({
            success : false,
            message : "something went wrong!!",
            data : console.log(error)
        })
    }
}

exports.isAdmin = async (req,res,next) => {
    try{
        if(req.user.accountType != "Admin"){
            return res.status(402).json({
                success : false,
                message : "this is only for Admin!"
            })
        }
        next();
    }
    catch(error){
        return res.status(401).json({
            success : false,
            message : "something went wrong!!",
            data : console.log(error)
        })
    }
}

exports.isInstructor = async (req,res,next) => {
    try{
        if(req.user.accountType != "Instructor"){
            return res.status(402).json({
                success : false,
                message : "this is only for Instructor!"
            })
        }
        next();
    }
    catch(error){
        return res.status(401).json({
            success : false,
            message : "something went wrong!!",
            data : console.log(error)
        })
    }
}