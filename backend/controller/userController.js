import User from "../model/userModel"
const loginUser = async(req,res)=>{
    const {email,password }  = req.body
    
    const UserFinded = User.findOne({email})
    if(UserFinded === password){
        res.status(200).json("login done")
    }
    else{
        console.error("login failed")
    }  
}




export default loginUser