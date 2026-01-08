const mongoose = require("mongoose");
const mailSender = require("../utils/mailsender");

const otpSchema = new mongoose.Schema({
    email:{ 
        type:String,
        required:true
    },
    otp:{
        type:Number,
        required:true
    },
    createdAt :{
        type:Date,
        default:Date.now,
        expiresAt:5*60
    },
});

async function SendVerificationMail(email,otp){
    try{
        const mailResponse = await mailSender(email,"studynotion verification!!",otp);
        console.log(mailResponse)
    }
    catch(error){
        console.log(error)
    }
}

otpSchema.pre("save",async function (next) {
    await SendVerificationMail(this.email,this.otp)
    next();
})

module.exports = mongoose.model("OTP",otpSchema);