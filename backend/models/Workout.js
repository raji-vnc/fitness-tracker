const mongoose=require('mongoose')
const workoutSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    name:{
        type:String,
        required:true,
        trim:true
    },
    type:{
        type:String,
        required:true,
        enum:['cardio','strength','flexibility','other']
    },
    duration:{
        type:Number,
        required:true
    },
    calories:{
        type:Number,
        required:true
    },
    date:{
        type:Date,
        default: Date.now
    }
})
module.exports=mongoose.model('workout',workoutSchema);