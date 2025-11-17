import { StatusCodes} from "http-status-codes";

const errorHandlerMiddleware = (error, req, res, next) => {
        console.log(error);
        const writeStatusCode = error.statusCode ||  StatusCodes.INTERNAL_SERVER_ERROR;
        const message = error.message || 'Something went wrong, try again';
        res.status(writeStatusCode).json({message});
    };

    export default errorHandlerMiddleware;