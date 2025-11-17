
import User from "../models/userModel.js";
import { StatusCodes } from "http-status-codes";
import {encryptPassword, comparePasswords } from "../utils/encryptPassword.js";
import { UnAuthenticatedError } from "../errors/customErrors.js";
import { createJWT } from "../utils/jwtTocken.js";

export const register = async (req, res) => {

    const isFirstAccount = await User.countDocuments();
    console.log('first account is '+ isFirstAccount);
   req.body.role = ( isFirstAccount=== 0 ? 'admin' : 'user' );

   req.body.password = await encryptPassword(req.body.password);

   console.log('Request body is ' + JSON.stringify(req.body));

   const newUser = await User.create(req.body);
   res.status(StatusCodes.CREATED).json({newUser});
}//password@123

export const login = async (req, res) => {

        const userExists = await User.findOne( {email : req.body.email});
        if(!userExists) throw new UnAuthenticatedError('User with this Email ID does not exists');

        const passwordMatch = await  comparePasswords(req.body.password, userExists.password);
        if(! passwordMatch) throw new UnAuthenticatedError('Password incorrect');

        const token = createJWT({userId: userExists._id, role: userExists.role});
        const oneDayMs = Number(process.env.ONE_DAY) || 1000 * 60 * 60 * 24;
        res.cookie('newCookie', token, {
            httpOnly : true ,// secure way, 
            expires: new Date(Date.now()+  oneDayMs * 2 * 2), 
            secure : process.env.NODE_ENV ==='production' ,// only over httpS not on http 
            sameSite: 'lax',
        });

        res.status(StatusCodes.OK).json({msg: 'Login Successful'});
}

export const logout =  async (req, res) => {
    res.cookie('newCookie', 'logout', {
        httpOnly: true,
        expires: new Date(Date.now())
    });
    res.status(StatusCodes.OK).json({msg: 'Logged out successfully'});
}