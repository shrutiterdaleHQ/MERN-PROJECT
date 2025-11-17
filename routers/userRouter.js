import { Router } from "express";
import { getCurrentUser, getApplicationStats, updateUser } from "../controllers/userController.js";
import { authenticateMiddleware } from "../middleware/authunticationMiddleware.js";
import { validateUpdateUser, validateJobStatus } from "../middleware/validationMiddleware.js";
import { authorisePermission } from "../middleware/authunticationMiddleware.js";
import upload from "../middleware/multerMiddleware.js";
const userRoutes = Router();

userRoutes.route('/current-user').get(authenticateMiddleware, getCurrentUser);
userRoutes.route('/update-user').patch(authenticateMiddleware,upload.single('avatar'), validateUpdateUser,updateUser);
userRoutes.route('/application-stats').post(authenticateMiddleware,authorisePermission('admin'),getApplicationStats);


export default userRoutes;