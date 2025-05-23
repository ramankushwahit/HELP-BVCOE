import mongoose from "mongoose"

const connectDB = async()=>{
     try{

     await mongoose.connect(process.env.MONGODATABASE_URL);
     console.log("Mongodb connect successfully");

     }catch(error){
        console.log(error);
     }
}

export default connectDB