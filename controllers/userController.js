import { StatusCodes } from "http-status-codes";
import Job from '../models/jobModel.js';
import User from '../models/userModel.js';
import mongoose from "mongoose";
import { notFoundError } from "../errors/customErrors.js";

export const getCurrentUser = async (req, res) => {
    const currentUser = await User.findOne({_id: req.user.userId});
    const userWithoutPassword = currentUser.deletePassword();
    
    
    if(!userWithoutPassword) throw new notFoundError;
    res.status(StatusCodes.OK).json({msg: 'Current user is', userWithoutPassword});
}

export const getApplicationStats = async (req, res) => {
    const jobCount = await Job.countDocuments();
    const userCount = await User.countDocuments();
    res.status(StatusCodes.OK).json({jobCount, userCount});
}

export const updateUser = async (req, res) => {
    console.log('error 1');
    const Obj = {...req.body};
    console.log('error 2');

    delete Obj.password;
    console.log('error 3');

    const updatedUser = await User.findByIdAndUpdate(req.user.userId, Obj);
    console.log('error 4');

    res.status(StatusCodes.OK).json({msg: 'User updated'});
}