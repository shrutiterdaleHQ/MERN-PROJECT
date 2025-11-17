import { StatusCodes } from "http-status-codes";

export class notFoundError extends Error  {
    constructor(message){
        super(message);
        this.name= 'error-NotFound';
        this.statusCode = StatusCodes.NOT_FOUND; 
    }

};

export class UnAuthenticatedError extends Error  {
    constructor(message){
        super(message);
        this.name= 'Error-UnAuthenticatedError';
        this.statusCode = StatusCodes.UNAUTHORIZED; 
    }

}

export class UnAuthorized extends Error  {
    constructor(message){
        super(message);
        this.name= 'Error-UnAuthorized';
        this.statusCode = StatusCodes.FORBIDDEN; 
    }

}

export class BadRequest extends Error  {
    constructor(message){
        super(message);
        this.name= 'Error-BadRequest';
        this.statusCode = StatusCodes.BAD_REQUEST; 
    }

}

