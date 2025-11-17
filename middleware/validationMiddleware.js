import { body, validationResult,param } from "express-validator";
import {BadRequest, UnAuthenticatedError, UnAuthorized, notFoundError} from '../errors/customErrors.js'
import { JOB_STATUS, JOB_TYPE, ROLES } from "../utils/constants.js";
import mongoose from "mongoose";
import Job from '../models/jobModel.js'
import User from "../models/userModel.js";

const validationErrors= (validationValue) => {
    return [
        validationValue, 
        (req, res, next)=> {
            const errors = validationResult(req);
            if(!errors.isEmpty()){
                const errorMsg = errors.array().map((error) => error.msg);
                throw new BadRequest(errorMsg);
                if(errorMsg[0].startWith('Not allowed')) throw new UnAuthorized(errorMsg);
            }
            next();
          },
    ];
};

export const validateJobTest = validationErrors([
    body('company').notEmpty().withMessage('company name is required'),
    body('position').notEmpty().withMessage('positiona is required'),
    body('jobLocation').notEmpty().withMessage('Job location is required'),
    body('jobStatus').isIn(Object.values(JOB_STATUS)).withMessage('Invalid job status'),
    body('jobType').isIn(Object.values(JOB_TYPE)).withMessage('Job type is invalid')
]);

export const validateParamId = validationErrors([
    param('id').custom(async (Id, {req}) => {
        const isValidId = mongoose.Types.ObjectId.isValid(Id);
        if(!isValidId) throw new BadRequest('Id is not valid');
        const findJob = await Job.findById(Id);
        if(!findJob) throw new notFoundError('job woith this Id does not exist');
        const isAdmin = req.user.role === 'admin';
        const isCreator = req.user.userId === findJob.createdBy.toString();
        if (isAdmin || isCreator) return findJob;  
        throw new UnAuthorized('Not allowed to access this item');
       
    })
   
]

);

export const validateUser = validationErrors([
    body('name').notEmpty().withMessage('name is required'), 
    body('email').notEmpty().withMessage('email is required').isEmail().withMessage('Invalid Email address').custom( async (email) => {
       const  emailExists = await User.findOne({email});
       if(emailExists) throw new BadRequest('Email Id already exists');
    }), 
    body('lastName').notEmpty().withMessage('last name is required'), 
    body('location').notEmpty().withMessage('location is required'), 
    body('role').isIn(Object.values(ROLES)).withMessage('Invalid role'), 
    body('password').notEmpty().withMessage('password is required').isLength({min: 8}).withMessage('Password must have minimum 8 characters.'),
]) ;

export const validateLogin = validationErrors([ 
    body('email').notEmpty().withMessage('email is required').isEmail().withMessage('Invalid Email address').custom( async (email) => {
       const  emailExists = await User.findOne({email});
       if(!emailExists) throw new BadRequest('User does not exist')
    }),  
    body('password').notEmpty().withMessage('password is required')
])

export const validateUpdateUser = validationErrors([
    body('name').notEmpty().withMessage('name is required'), 
    body('email').notEmpty().withMessage('email is required').isEmail().withMessage('Invalid Email address')
    .custom( async (email, {req}) => {
       const  userWithGivenEmail = await User.findOne({email});
        if(userWithGivenEmail && userWithGivenEmail._id.toString() !== req.user.userId ) 
         {throw new BadRequest('Email Id already exists');}
    }), 
    body('lastName').notEmpty().withMessage('last name is required'), 
    body('location').notEmpty().withMessage('location is required'), 
    body('role').isIn(Object.values(ROLES)).withMessage('Invalid role'),
])

export const validateJobStatus= validationErrors([
    body('name').notEmpty().withMessage('name is required'), 
    body('email').notEmpty().withMessage('email is required').isEmail().withMessage('Invalid Email address')
    .custom( async (email, {req}) => {
       const  userWithGivenEmail = await User.findOne({email});
        if(userWithGivenEmail && userWithGivenEmail._id.toString() !== req.user.userId ) 
         {throw new BadRequest('Email Id already exists');}
    }), 
    body('lastName').notEmpty().withMessage('last name is required'), 
    body('location').notEmpty().withMessage('location is required'), 
    body('role').isIn(Object.values(ROLES)).withMessage('Invalid role'),
])

export const validateRegisterInput = validationErrors ([
    body('name').notEmpty().withMessage('name is required'),
    body('email')
    .notEmpty().withMessage('E-mail is required')
    .isEmail().withMessage('Invalid email format')
    .custom(async (email) => {
        const user = await User.findOne({email})
        if(user) {
            throw new BadRequest('Email already exists');
        }
    }),
    body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({min: 8}).withMessage('Password must be at least 8 characters long'),
    body('location').notEmpty().withMessage('Location is required'),
    body('lastName').notEmpty().withMessage('Last name is required'),
]);