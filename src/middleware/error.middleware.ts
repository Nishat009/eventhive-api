import { ErrorRequestHandler, Request, Response } from "express";
import {AppError, type errorType } from "../utils/appError";
import { ZodError } from "zod";
type ErrorBody = {
   success : false;
    message : string;
    error?: errorType[];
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
            if (err.error) {
                body.error = err.error;
            }
        res.status(err.statusCode).json(body);
        return;
    }

    if(err instanceof ZodError) {
        const body: ErrorBody = { 
            success: false, 
            message: "Validation Error" ,
            error: err.issues.map((issue) => ({
                field: issue.path.join('.'),
                message: issue.message 
                })),
        };
       
    }
    if(isObject(err)){
        if(err.type === 'entity.parse.failed'){
            res.status(400).json({
                success: false,
                message: "Invalid JSON payload",
            });
    }

    switch (err.code){
    case "23505":
        res.status(409).json({ success: false, message: "Email already registered" });
        return;
      case "23514":
      case "22P02":
      case "22003":
        res.status(400).json({ success: false, message: "Validation Error" });
        return;
      case "23503":
        res.status(404).json({ success: false, message: "Event not found" });
        return;    
    }
}

console.error(err);
res.status(500).json({ success: false, message: "Internal Server Error" });
}