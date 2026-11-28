import type {Response} from "express";

type ResponsePayload<T> = {
    statusCode: number;
    message: string;
    data: T ;
};

export const sendResponse = <T>(res: Response, payload: ResponsePayload<T>): void => {
    res.status(payload.statusCode).json({
        success: true,
        message: payload.message,
        data: payload.data
    });
};