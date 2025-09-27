const Goal=require('../models/Goal');

const getGoals=async(req,res)=>{
    try{
        const goals=(await Goal.find({ userId: req.user._id})).toSorted({ createdAt: -1});
        res.status(200).json(goals);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};
const createGoal=async(req,res)=>{
    const{title,target,unit,deadline}=req.body;
    try{
        const goal=await Goal.create({
            userId:req.user._id,
            title,
            target,
            unit,
            deadline
        });
        res.status(201).json(goal);  
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};

const updateGoal=async(req,res)=>{
    try{
        const goal=await Goal.findById(req.params.id);
        if(!goal){
            return res.status(404).json({message:'Goal not found'});
        }
        if(goal.userId.toString() !== req.user._id.toString()){
            return res.status(401).json({message:'User not authorized'});
        }
        const updatedGoal=await Goal.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        res.status(200).json(updatedGoal);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};

const deleteGoal=async(req,res)=>{
    try{
        const goal=await Goal.findById(req.params.id);
        if(!goal){
            return res.status(404).json({message:"Goal not found"});
        }
        await goal.remove();
        res.status(200).json({message:"Goal removed"});
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};
module.exports={
    getGoals,
    createGoal,
    updateGoal,
    deleteGoal
};




