const mongoose=require('mongoose');
const goalSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    title:{
        type:String,
        required:true,
        trim:true
    },
    target:{
        type:Number,
        required:true
    },
    current:{
        type:String,
        required:true
    },
    unit:{
        type:String,
        required:true
    },
    deadline:{
        type:Date,
        required:true
    },
    createdAt:{
        type:Date,
        default: Date.now
    }

});
module.exports=mongoose.model('Goal',goalSchema);