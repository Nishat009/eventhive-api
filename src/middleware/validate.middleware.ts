import { RequestHandler } from "express";
import { ZodType } from "zod";
import { AppError, ErrorDetail } from "../utils/AppError";

type RequestSchemas = {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
};

export const validateRequest = (schema: RequestSchemas): RequestHandler => {
    return (req, _res, next) => {
        const errors: ErrorDetail[] = [];
        if(schema.params) {
            const result = schema.params.safeParse(req.params);
            if(!result.success) {
                for (const issue of result.error.issues) {
          errors.push({ field: issue.path.join(".") || "params", message: issue.message });
        }
        }
            }
        if(schema.query) {
            const result = schema.query.safeParse(req.query);
            if(!result.success) {
                for (const issue of result.error.issues) {
            errors.push({ field: issue.path.join(".") || "query", message: issue.message });
            }
        }
    }
    if(schema.body) {
        const result = schema.body.safeParse(req.body ??{});
        if(result.success) {
            req.body = result.data;
        }
        else{
            for (const issue of result.error.issues) {
                errors.push({ field: issue.path.join(".") || "body", message: issue.message });
            }
        }
    }
    if(errors.length > 0) {
        throw new AppError( 400, "Validation Error", errors);
    }
    next();
        }

}
