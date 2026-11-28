import {AuthPayload} from '../modules/auth/auth.interface';
export declare global{
    namespace Express {
        interface Request {
            user?: AuthPayload;
        }
    }
}