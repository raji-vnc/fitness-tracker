const express=require('express');
const mongoose=require('mongoose');
const dotenv=require('dotenv');
const cors=require('cors');
const helmet=require('helmet');
const morgan=require('morgan');

dotenv.config();

const authRoutes=require('./routes/authRoutes');
const workoutRoutes=require('./routes/workoutRoutes');
const goalRoutes=require('./routes/goalRoutes');

const app=express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('./api/auth',authRoutes);
app.use('/api/workouts',workoutRoutes);
app.use('/api/goals',goalRoutes);

mongoose.connect(process.env.MONGODB_URI,{
    useNewUrlParser:true,
useUnifiedToplogy:true,
})
.then(()=>console.log('MongoDB connected'))
.catch(err=>console.log(err))
const PORT=process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Server running on port${PORT}`);
});