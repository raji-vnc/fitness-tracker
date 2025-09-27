const express=require('express');
const router=express.Router();
const {getWorkouts,createWorkout,updateWorkout,deleteWorkout}=require('../controllers/workoutController');
const auth=require('../middleware/auth');

router.route('/')
.get(auth,getWorkouts)
.post(auth,createWorkout);
module.exports=router;