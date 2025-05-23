import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/database.js";
import userRouter from "./routes/UserRoute.js"
import messageRouter  from './routes/Message.js'
import lostandfoundRouter from './routes/lostandfound.js';

dotenv.config({});

const app = express();

// midddleware
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cookieParser());
const corsOption = {
    origin : "http://localhost5173",
    Credentials : true
}
app.use(cors(corsOption));


// define port
const PORT = process.env.PORT || 4000;

//Routes
app.use("/api/v1/user" , userRouter);
app.use("/api/v1/messages" , messageRouter);
app.use('api/v1/reports', lostandfoundRouter);

//Listen Port

app.listen(PORT , () =>{
      connectDB();
      console.log(`App is running at Port ${PORT}`);
})