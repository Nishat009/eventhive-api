import { pool } from "../../config/db";
import { IUser, SafeUser, UserRole } from "./auth.interface";

const findUserByEmail = async (email: string): Promise<IUser | null> => {
    const result = await pool.query<IUser>(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );
    return result.rows[0] || null;
};

const createUser = async (payload: { name: string;
  email: string;
  password: string;
  role: UserRole;}): Promise<SafeUser> => {
const { name, email, password, role } = payload;
  const result = await pool.query<SafeUser>(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, created_at, updated_at`,
    [name, email, password, role],
  );
  return result.rows[0];
};
export const authRepository = {
    findByEmail: findUserByEmail,
    create: createUser,
  
};