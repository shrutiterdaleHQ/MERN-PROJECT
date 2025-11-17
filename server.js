import 'express-async-errors'; // import it at very top otherwise it gives error
import * as dotenv from 'dotenv' // dotenv is library
dotenv.config();// reads .env , parses values &  sets values in process.env
import express, { json } from 'express'
const app = express();
import morgan from 'morgan'; 
import mongoose from 'mongoose';
import cors from 'cors';
import {body, validationResult} from 'express-validator';
// custom import
//router
import jobRoutes from './routers/jobRoutes.js';
import userAuthRoutes from './routers/userAuthRoutes.js';
import userRoutes from './routers/userRouter.js';

import errorHandlerMiddleware from './middleware/errorHandlerMiddleware.js';
import { validateJobTest } from './middleware/validationMiddleware.js';
import cookieParser from 'cookie-parser';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.resolve(__dirname, './public')));

if(process.env.NODE_ENV === 'development'){
   app.use(morgan('dev'));
}

app.use(express.json()); // to parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // parse application/x-www-form-urlencoded

app.use(cors({
     origin: 'http://localhost:5174',
     credentials: true,
   }));
app.use(cookieParser());

 app.get('/',(req, res)=>{
    res.send('response sent');
 });

 app.get('/api/v1/test',
 (req, res) => {
   res.json({message: 'test'});
 }

 );
app.use('/api/v1/jobs', jobRoutes); //jourouters handle routing 
app.use('/api/v1/auth', userAuthRoutes);
app.use('/api/v1/user', userRoutes);
// Not found-- this one gets triggered by something non existing for example /api/v9/colas-- this route is not mentioned anywhere in the code
//if the resource only does not exist

app.get(/.*/, (req, res) =>{
  res.sendFile(path.resolve(__dirname, './public', 'index.html'));
});


 //something went wrong gets triggered when the url is one of the existing urls like /api/v1/jobs/. But there is problem with something inside function
 //ex. console.log(jorrrr) instead of console.log(jobs); inside app.delete or app.get etc

 app.use((errorHandlerMiddleware));

 const port = process.env.PORT || 5100;

 const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(port, () => {
      console.log('Server is running on port', port);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
};

startServer();

 