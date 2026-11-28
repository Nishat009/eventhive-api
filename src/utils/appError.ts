export type errorType = {field: string, message: string};

export class AppError extends Error {
     statusCode: number;
     error?: errorType[];

    constructor( statusCode: number,message: string, error: errorType[] = []) {
        super(message);
        this.name = "AppError";
        this.statusCode = statusCode;
        if (error) {
            this.error = error;
        }
    }
}