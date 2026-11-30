export type UserRole = "attendee" | "organizer";

export interface AuthPayload {
    id: number;
    role: UserRole;
}

export interface IUser{
    id: number;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    created_at: Date;
    updated_at: Date;
}

export type SafeUser = Omit<IUser, "password">;

export interface SignupPayload {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface LoginResult {
    token: string;
    user:{
        id: number;
        name: string;
        email: string;
        role: UserRole;
    }
}