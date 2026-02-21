import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";

import authRouter from "./routes/authRouter.js";
import adminRouter from "./routes/adminRouter.js";
import productRouter from "./routes/productRouter.js"

let app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

app.use((req,res,next)=>{
    let token = req.header("Authorization");
    if(token!=null){
        token = token.replace("Bearer ","");
        jwt.verify(token,"sliit2025#",(err,decoded)=>{
            if(!err){
                req.user = decoded;
            }
        });
    }
    next();
});



let mongourl ="mongodb+srv://Admin:boola@cluster0.n2tnb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(mongourl);

let connection =mongoose.connection
connection.once("open",()=>{
    console.log("Mongodb successfully connected");
})


app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);
app.use("/api/products", productRouter);


app.listen(3000,()=>{
    console.log("Server start");
})