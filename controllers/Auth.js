const User = require("../models/User");
const OTP = require("../models/OTP");
const OtpGenerator = require("otp-generator");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const mailSender = require("../utils/mailsender");

exports.sendOTP = async(req,res) => {
    try{
        const {email} = req.body;
        const checkUserPresent = await User.findOne({email});
        if(checkUserPresent){
            return res.status(401).json({
                success:false,
                message:"user already exist"
            })
        };
        var otp = OtpGenerator.generate(10,{
            upperCaseAlphabets:false,
            lowerCaseAlphabets:false,
            specialChars:false
        });
        console.log(otp);

        var result = await OTP.findOne({otp:otp});
        while(result){
            otp = OtpGenerator(6,{
                upperCaseAlphabets:false,
                lowerCaseAlphabets:false,
                specialChars:false
            });
            result = await OTP.findOne({otp:otp});
        };
        const payload = {email,otp};
        const otpBody = await OTP.create(payload);
        console.log(otpBody);

        res.status(200).json({
            success:true,
            data : otp,
            message : "OTP sent successfully"
        });
    }

    catch(error){
        console.log(error);
        res.status(401).json({
            success : false,
            message : "something went wrong while sending OTP!!"
        })
    };
}



exports.signup = async(req,res) => {
    try{
        const {
        firstname,
        lastname,
        email,
        password,
        confirmPassword,
        accountType,
        otp
    } = req.body;

    if (!firstname || !lastname ||!email ||!password ||!confirmPassword || !otp){
        return res.status(403).json({
           success : false,
           message : "fill the details carefully"
        })
    };
    if(password !== confirmPassword){
        return res.status(403).json({
           success : false,
           message : "passwords do not match "
        })
    };
    const checkUser = await User.findOne({email})
    if(checkUser){
        return res.status(401).json({
           success : false,
           message : "user already exist"
        })
    };

    const recentOtp = await OTP.findOne({email}).sort({createdAt:-1}).limit(1);
    console.log(recentOtp);
    if(recentOtp.length == 0){
        return res.status(400).json({
           success : false,
           message : "otp not found!!"
        });
    }
    else if(otp !== recentOtp){
        return res.status(400).json({
           success : false ,
           message : "invalid otp!"
        });
    }

    const hashPassword = await bcrypt.hash(password,10);
    const profileDetails = await Profile.create({
        gender : null ,
        dob : null,
        bio : null,
        number : null
    }) ;
    const user = await User.create({
        firstname,
        lastname,
        email,
        password:hashPassword,
        accountType,
        additionaldetails:profileDetails._id,
        image:`https://api.dicebear.com/5.x/initials/svg?seed=${firstname}${lastname}`
    });
    return res.status(200).json({
        success : true,
        message : "user registered successfully!!",
        user
    });
    }
    catch(error){
        console.log(error)
        return res.status(401).json({
            success : false,
            message : "something went wrong while signing up!!"
        });
    }
}



exports.login = async (req,res) => {
    try{
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(401).json({
                success : false,
                message : "fill the details carefully!"
            });
        }
        const user = await User.findOne({email});
        if (!user){
            return res.status(403).json({
                success : false,
                message : "user is not registered ,go and signup first"
            });
        }

        if(await bcrypt.compare(password,user.password)){
            const payload={
                email:user.email,
                id:user._id,
                accountType:user.accountType
            };
            const token = jwt.sign(payload,process.env.JWT_SECRET,{
                expiresIn:"2h"
            });
            user.token = token;
            user.password = undefined;

            const options = {
               expires : new Date(Date.now()+ 3*24*60*60*100),
               httpOnly : true
            };
            res.cookie("token",token,options).status(200).json({
                success : true,
                message :"user logged inn successfully!",
                token,
                user
            });
        }
        else{
            return res.status(401).json({
                success : false ,
                message : "password do not match",
            })
        };
    }
    catch(error){
        return res.status(403).json({
            success: false,
            message:"something went wrong while logging inn!!"
        })
    };
}



exports.changePassword = async(req,res) => {
    try{
        const {email,oldPassword,newPassword,confirmNewPassword} = req.body;
        if(!email || !oldPassword || !newPassword || !confirmNewPassword){
            return res.status(400).json({
                success : false,
                message : "please fill all details"
            })
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(402).json({
                success : false,
                message : "bhai signup kr phle"
            });
        }
        if(newPassword != confirmNewPassword){
            return res.status(401).json({
                success : false,
                message : "bhaai password hi match nhi krrha"        
            });
        }

        const hashedNewPassword = await bcrypt.hash(newPassword,10);
        const newUser = await User.updateOne({
            password : hashedNewPassword
        });

        const body = "your password is updated successfully!";
        const mailResponse = await mailSender(email,"password updated!!",body);
        console.log(mailResponse);

        return res.stauts(200).json({
            success : true,
            message : "password updated!!",
            newUser
        });
    }
    catch(error){

        return res.status(400).json({
            success : false,
            message : "something went wrong!",
            data : console.error()
        });
    } 
}
