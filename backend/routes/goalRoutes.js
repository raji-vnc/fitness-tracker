const express=require('express');
const router=express.Router();
const {getGoals,createGoal,updateGoal,deleteGoal}=require('../controllers/goalController');
const auth = require('../middleware/auth');

router.route('/')
.get(auth, getGoals)
.post(auth, createGoal);

router.route('/:id')
.put(auth, updateGoal)
.delete(auth,deleteGoal);

module.exports=router;