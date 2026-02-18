// import User from "../model/userModel"
import courseAddingSchema from "../model/courseSchema"

const adminEmail = "admin@gmail.com"
const adminPassword = "admin123"
const loginAdmin = async(req,res)=>{
    const {email,password }  = req.body

    if(adminEmail===email && adminPassword=== password){
        res.status(200).json({data:"login done"})
    }
    else{
        console.error("login failed")
    }  
}

const addingCourse = async(req,res)=>{
    const {title,description}  = req.body
    if(title&description){
        const newCourse = new courseAddingSchema({
            title,
            description
        })

        const createdCourse = await newCourse.save()
        res.status(201).json({data:createdCourse})
    }else{
        res.status(400).json({data:"error"})
    }
}

const getCourse = async(req,res)=>{
    try {
        const courses = addingCourse.find({})
        console.log(courses);
        res.status(200).json(courses)
    } catch (error) {
        console.log(error);    
    }
}


export  {loginAdmin,addingCourse,getCourse}
