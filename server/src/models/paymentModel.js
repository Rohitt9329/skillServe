const mongoose=require("mongoose");
const paymentSchema=new mongoose.Schema(
    {
        booking:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"booking",
            required:true,

        },
        amount:{
            type:Number,
            required:true,
        },
        paymentId:{
            type:String,
            required:true
        },
        
    }
)