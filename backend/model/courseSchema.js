import mongoose from "mongoose";

const courseSchema = mongoose.Schema(
    {
        title:{
            type:"string",
            required:true
        },
        description:{ 
            type:"string",
            required:true,
            levels:{
                description:"string"
            }
        }

    }
)

const courseAddingSchema = mongoose.model('courseSchema',courseSchema)

export default courseAddingSchema;