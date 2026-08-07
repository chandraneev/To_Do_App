const { default: mongoose } = require("mongoose");

const todoSchema=new mongoose.Schema({
    todoname:{
        type:String,
        required:true,
    },
    tododate:{
        type:String,
        required:true,
    },
    todotime:{
        type:String,
        required:true,
    },
    completed:{
        type:Boolean,
        default:false,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    }
});

module.exports=mongoose.model("Todo",todoSchema);