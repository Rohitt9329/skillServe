const express=require("express")
const dotenv=require("dotenv")

const connectDB=require("./src/config/db");

const app=express();
app.use(express.urlencoded({extended:true}));

dotenv.config();

app.get("/",(req,res)=>{
    res.send({msg:"skilware api is Runing"})
})


// connect db

connectDB()
app.listen(process.env.PORT,()=>{
    console.log(`server is runing is port ${process.env.PORT}`);
    
})
