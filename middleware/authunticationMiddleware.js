import { UnAuthenticatedError, UnAuthorized } from "../errors/customErrors.js";
import { verifyJWT } from "../utils/jwtTocken.js";

export const authenticateMiddleware = (req, res, next) => {
    const {newCookie} = req.cookies;
    if(!newCookie) throw new UnAuthenticatedError ('Cookie does not exist');

    try{
        const {userId, role} = verifyJWT(newCookie);
        req.user = {userId: userId, role: role};
        console.log('done authentication');
        next();
    }catch(err) {
        throw new UnAuthenticatedError ('Authentication error- from authentication middleware');
    }
}

export const  authorisePermission = (...roles) => {
        return (req, res, next) =>{
            if(! roles.includes(req.user.role)) throw new UnAuthorized('only admin is allowed to access this data');
            next();
        }
}