const Workout = require('../models/Workout');
const workout=require('../models/Workout');

const getWorkouts=async(req, res)=>{
    try{
        const workouts=(await Workout.find({userId:req.user._id})).toSorted({date:-1});
        res.status(200).json(workouts);
    }
    catch(error){
        res.status(500).json({message :error.message})
    }
};

const createWorkout=async(req, res)=>{
    const {name,type,duration,calories}=req.body;
    try{
        const workout=await Workout.create({
            userId:req.user._id,
            name,
            type,
            duration,
            calories
        });
        res.status(201).json(workout);
    }
    catch(error){
        res.status(500).json({message: error.message})
    }
};

const updateWorkout=async(req,res)=>{
    try{
        const workout=await Workout.findById(req.params.id);
        if(!workout){
            return res.status(404).json({message: 'User not authorized'})
        }
        const updatedWorkout=await Workout.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        res.status(200).json(updatedWorkout);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};

const deleteWorkout=async(req, res)=>{
    try{
        const workout=await Workout.findById(req.params.id);
        if(!workout){
            return res.status(404).json({message:'workout not found'})
        }
        if(workout.userId.toString()!==req.user._id.toString()){
            return res.status(401).json({message:'User not authorized'});
        }
        await workout.remove();
        res.status(200).json({message:'Workout rempved'});

    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};

module.exports={
    getWorkouts,
    createWorkout,
    updateWorkout,
    deleteWorkout
};
