import mongoose, { connect } from "mongoose";
const MONGO_URI = "mongodb+srv://lms:lms123@cluster0.fwzkaln.mongodb.net/?appName=Cluster0"
const connectDb = async ()=>{
    try {
        const database = await  mongoose.connect(MONGO_URI)
        console.log(`connected:${database.connection.host}`);
        
    } catch (error) {
        console.error("error")
    }
}
export default connectDb