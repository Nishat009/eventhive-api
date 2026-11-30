import { ErrorRequestHandler, Request, Response } from "express";
import {AppError, type ErrorDetail } from "../utils/AppError";
import { ZodError } from "zod";
type ErrorBody = {
   success : false;
    message : string;
    errors?: ErrorDetail[];
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

export const notFoundHandler = (_req: Request, res: Response): void => {
  const body: ErrorBody = { 
    success: false, 
    message: "Route not found" 
};
  res.status(404).json(body);
};

export const globalErrorHandler: ErrorRequestHandler = (err, _req, res, _next): void => {
    if (err instanceof AppError) {
        const body: ErrorBody = { 
            success: false, 
            message: err.message };
            if (err.errors && err.errors.length>0) {
                body.errors = err.errors;
            }
        res.status(err.statusCode).json(body);
        return;
    }


    if(err instanceof ZodError) {
        res.status(400).json({
            success: false, 
            message: "Validation Error" ,
            errors: err.issues.map((issue) => ({
                field: issue.path.join('.'),
                message: issue.message 
                })),
        })
       return; 
       
    }
    if(isObject(err) && err.type === "entity.parse.failed"){
        // if(err.type === 'entity.parse.failed'){
            res.status(400).json({
                success: false,
                message: "Invalid JSON payload",
            });
            return
    }
    // console.error(err)

    // switch (err.code){
    // case "23505":
    //     res.status(409).json({ success: false, message: "Email already registered" });
    //     return;
    //   case "23514":
    //   case "22P02":
    //   case "22003":
    //     res.status(400).json({ success: false, message: "Validation Error" });
    //     return;
    //   case "23503":
    //     res.status(404).json({ success: false, message: "Event not found" });
    //     return;    
    // }
// }

console.error(err);
res.status(500).json({ success: false, message: "Internal Server Error" });
}