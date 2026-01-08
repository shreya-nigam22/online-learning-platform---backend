const User = require("../models/User");
const Profile = require("../models/Profile");
const { findByIdAndDelete } = require("../models/Section");


exports.updateProfile = async(req,res) => {
    try{
        const {gender,bio="",dob,number} = req.body;
        const UserID = req.user.id;
        if(!gender || !dob || !number || !UserID){
            return res.status(301).json({
                success : false,
                message : "all fields are required "
            })
        };
        const UserDetails = await User.findById(UserID);
        const ProfileDetails = await User.findByIdAndUpdate({_id:UserDetails.additionaldetails},
                                                            {
                                                                gender:gender,
                                                                bio:bio,
                                                                dob:dob,
                                                                nuber:number
                                                            },
                                                            {new:true}  
        );
        return res.status(200).json({
            success : true,
            message : "profile updated successfully",
            data : ProfileDetails
        });
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while updating the profile",
            data : console.error(error)
        })
    };
}


exports.deleteAccount = async(req,res) => {
    try{
        const UserID = req.user.id;
        const userDetails = await User.findById({_id:UserID})
        if(!userDetails){
            return res.status(301).json({
                success : false,
                message : "didnt got the id correctly"
            });
        }
        await User.findByIdAndDelete({_id:userDetails.additionaldetails})
        await User.findByIdAndDelete({UserID});
        return res.status(200).json({
            success : true,
            message : "account deleted successfully"
        });
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while deketing account",
            data : console.error(error)
        });
    }
}