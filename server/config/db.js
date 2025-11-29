import mongoose from "mongoose";

const connectDb = async ()=>{
    try{

        const db = await mongoose.connect(process.env.MONGODB_URL)

        console.log("mongodb connected sucesss")

    }catch(err){
        console.log(err.message)
    }
}

export default connectDb