import {configureStore} from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import workoutReducer from '../features/workouts/workoutSlice';
import goalReducer from '../features/goals/goalSlice';

export const store=configureStore({
    reducer:{
        auth:authReducer,
        workouts:workoutReducer,
        goals:goalReducer
    }
});