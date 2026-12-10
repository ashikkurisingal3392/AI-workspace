import mongoose from "mongoose";


export async function connectionDB() {


    try{

        await mongoose.connect(process.env.MONGODB_URI)

        console.log("MongoDb connection established");
        

    }
    catch(err){

        console.error("MOngodb connection failed",err.message);
        throw err
        

    }
    
}