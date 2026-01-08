const User = require("../models/User");
const mailSender = require("../utils/mailsender");
const bcrypt = require("bcrypt");


exports.resetPasswordToken = async (req,res) => {
    try{
        const {email} = req.body
        if(!email){
            return res.stauts(302).json({
                success : false,
                message : "bro fill the email first"
            })
        }
        const user = await User.findOne({email})
        if(!user){
            return res.status(402).json({
                success : false,
                message : "there is no user registered to this email"
            })
        }
        const token = crypto.randomUUID()
        const updateDetails = User.findOneAndUpdate({email},
                                                    {
                                                        token:token,
                                                        resetPasswordExpires:Date.now() + 5*60*1000
                                                    },
                                                    {new:true}
        )
        const url = `http://localhost:3000/update-password/${token}`
        
        await mailSender(email,"password reset link",`linl : ${url}`)

        return res.status(200).json({
            success : true,
            message : "email sent successfully!",
        })
    }
    catch(error){
        return res.status(401).jspn({
            success : false,
            message : "something went wrong!!",
            data : console.log(error)
        })
    }
}



exports.resetPassword = async (req,res) => {
    try{
        const {token,password,confirmPassword} = req.body
        if(password != confirmPassword){
            return res.status(301).json({
                success : false,
                message :"pls fill the passwords carefully!"
            })
        }
        if(!token){
            return res.status(302).json({
                success : false,
                message : "bro there is no token "
            })
        }
        const userDetails = User.findOne({token : token})
        if(!userDetails){
            return res.status(302).json({
                success : false,
                message : "invalid token"
            })
        }
        if(userDetails.resetPasswordExpires < Date.now()){
            return res.status(301).json({
                success : false,
                message : "bhai password reset krne ka jo token h vo expire hogya"
            })
        }
        const hashedPassword = await bcrypt.hash({password},10)
        const user = await User.findOneAndUpdate({token : token},
                                           {password : hashedPassword},
                                           {new : true} 
        )
        return res.status(200).js0n({
            success : true,
            message : "bhai hogya reset tera password ab mt bhulna okay??",
            data : user
        })

    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while resetting the password with the link ",
            data : console.log(error)
        })
    }
}



