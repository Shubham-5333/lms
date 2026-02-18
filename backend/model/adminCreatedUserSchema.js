import mongoose from 'mongoose'


const adminCreatedUserSchema = mongoose.Schema(
    {
        userEmail:{
            type: "string",
            required:true
        },
        userPassword:{
            type:"string",
            required:"true"
        },
    }
)

const createdUser = mongoose.model('adminCreatedUser',adminSchema)
export default createdUser