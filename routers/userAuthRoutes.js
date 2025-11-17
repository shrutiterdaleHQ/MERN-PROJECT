import { Router } from "express";
import { login, register, logout } from "../controllers/userAuthController.js";
import { validateLogin, validateUser, validateRegisterInput} from "../middleware/validationMiddleware.js";

const userAuthRoutes = Router();

userAuthRoutes.post('/login',  validateLogin, login);
userAuthRoutes.post('/register', validateRegisterInput, register);
userAuthRoutes.get('/logout', logout);

export default userAuthRoutes;