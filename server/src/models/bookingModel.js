const mongoose=require("mongoose");

const bookingSchema=new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"user",
            required:true,
        },
        provider:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"provider",

        },
        service:[
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"service"
            },
        ],
        totalPrice:{
            type:Number,
            required:true,
        },
        status:{
            type:String,
            enum:["Requested","Accepted","InProgress","Completed","Cancelled"],
            default:"Requested"
        },
        bookingDate:{
            type:Date,
            required:true,

        },
        paymentStatus:{
            type:String,
            enum:["pending","Compeleted","Failed"],
            default:"pending",
        },
    },
    {timestamps:true}
);

module.exports=mongoose.model("booking",bookingSchema);