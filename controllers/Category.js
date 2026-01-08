const Category = require("../models/Category");
const Course = require("../models/Course");


exports.createCategory = async (req,res) => {
    try{
        const {name,description} = req.body;
        if(!name || !description){
            return res.status(301).json({
                success : false,
                message : "fill all the details "
            })
        }
        const CategoryDetails = await Category.create({
            name : name,
            description : description
        })
        console.log(CategoryDetails)

        return res.status (400).json({
            success : true ,
            message : "tags created successfully",
            data : CategoryDetails
        })
    }
    catch(error){
        return res.status(301).json({
            success : false,
            message : "something went wrong while creating tags",
            data : error.message
        })
    }
}


exports.FetchAllCategories = async (req,res) => {
    try{
        const allCategory = await Tag.find({},{name:true,description:true})
        console.log(allCategory)

        return res.status(200).json({
            success : true,
            message : "fetched all tags successfully",
            data : allCategory
        })

    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wroing while fetching tags"
        })
    }
}


exports.categoryPageDetails = async(req,res) => {
    try{
        const {categoryID} = req.body;
        if(!categoryID){
            return res.status(301).json({
                success : false,
                message : "fill the details bro"
            })
        }
        const showCategoryPages = await Category.findById(categoryID)
                                                .populate("courses")
                                                .exec();

        if(!showCategoryPages){
            return res.status(302).json({
                success : false,
                message : "didnt find any page of the selected category"
            })
        }
        const showOtherCategoryPages = await Category.find({_id:{$ne:categoryID}})
                                                     .populate("courses")
                                                     .exec();
        if(!showOtherCategoryPages){
            return res.status(302).json({
                success : false,
                message : "didnt find any page of the other category"
            })
        }                                             
        const topSellingCourses = await Course.find({})
                                              .sort({totalSales:-1})
                                              .limit(10);
        if(!topSellingCourses){
            return res.status(302).json({
                success : false,
                message : "didnt find any page of the top selling courses category"
            })
        }                                      
        return res.status(200).json({
            success : true,
            message : "category page details fetched successfully!!"
        })                                             
    }
    catch(error){
        return res.status(400).json({
            success : false,
            message : "something went wrong while fetching the category page ",
            data : error.message(error)
        })
    }
}