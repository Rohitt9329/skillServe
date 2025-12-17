const mongoose=require("mongoose")
const categoryModel= new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true,
            unique:true,
        },
        description:{
            type:String,
            trim:true,

        },
    },
    {timestamps:true}
);
mongoose.exports=mongoose.model("category",categorySchema);
