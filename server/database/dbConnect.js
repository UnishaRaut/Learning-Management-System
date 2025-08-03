import mongoose from "mongoose";

const connectDB = async ()=> {
    try{
        await mongoose.connect(process.env.MongoURI)
        console.log("MongoDB connected");
    }
    catch(error){
        console.log("error connecting ");
    }
}
export default connectDB;