import jwt,{ type SignOptions } from "jsonwebtoken";
import { env } from "../../config/env";
import { AppError } from "../../utils/appError";
import { AuthPayload, LoginPayload, LoginResult, SafeUser, SignupPayload } from "./auth.interface";
import { authRepository } from "./auth.repository";
import bcrypt from "bcrypt";
const signup = async (payload: SignupPayload): Promise<SafeUser> => {
    const { name, email, password } = payload;
    const role = payload.role ?? "attendee";
    const existingUser = await authRepository.findByEmail(email);
    if (existingUser) {
        throw new AppError(409, "email already exists");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    return await authRepository.create({ name, email, password: hashedPassword, role });
};

const login = async (payload: LoginPayload): Promise<LoginResult> => {
    const {email, password } = payload;
    const user = await authRepository.findByEmail(email);
    if (!user) {
        throw new AppError(401, "Invalid email or password");
    }

    const isPassMatched = await bcrypt.compare(password, user.password);
    if (!isPassMatched) {
        throw new AppError(401, "Invalid email or password");
    }

    const jwtPayload:AuthPayload = { id: user.id,  role: user.role };
    const token = jwt.sign(jwtPayload, env.JWT_SECRET,{
        expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
    }) ;
    return { 
        token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
     }; 
    };

export const authService = {
    signup,
    login, 
}