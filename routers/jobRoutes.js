import { Router } from "express";
import { getAllJobs, getJobwithId, editJob, deleteJob, createJob, showStats } from "../controllers/jobControllers.js";
import { validateJobTest, validateParamId } from "../middleware/validationMiddleware.js";
import { authenticateMiddleware } from "../middleware/authunticationMiddleware.js";
const jobRoutes = Router();

// router.route('/').get(getAllJobs).post(createJob); //=router.route.get('/', getAllJobs) router.route('/).get(getJobs)
// router.route('/:id').get(getJobwithId).patch(editJob).delete(deleteJob);

jobRoutes.route('/').get(authenticateMiddleware, getAllJobs).post(validateJobTest,authenticateMiddleware, createJob);
jobRoutes.route('/stats').get(showStats);
jobRoutes.route('/:id').get(authenticateMiddleware, getJobwithId).patch(validateJobTest, authenticateMiddleware,editJob).delete(authenticateMiddleware, validateParamId,  deleteJob);

export default jobRoutes;