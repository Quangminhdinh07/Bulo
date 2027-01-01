import { z } from "zod";
import { Router, Request, Response } from "express"
import { hashPassword } from "../auth/passwords.js";
import { pool } from "../db.js";
import { isUniqueViolation } from "../db/errors.js";

export const authRouter = Router();

const registerSchema = z.object({
  username: z.string().trim().min(1).max(50).regex(/^[a-zA-Z0-9_.]+$/, "Only letters, numbers, _ and ."),
  display_name: z.string().trim().min(1).max(50),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(8),
});


authRouter.post("/register", async (req: Request, res: Response) => {
  const result = registerSchema.safeParse(req.body);
  if (result.success) {
    const fields = result.data;
    try {
        const detail = await pool.query(`
            INSERT INTO Users (username, display_name, email, password_hash)
            VALUES ($1, $2, $3, $4)
            RETURNING id, username, display_name, email, created_at`,
            [fields.username, fields.display_name, fields.email, await hashPassword(fields.password)]
        );
        res.status(201).json(detail.rows[0]);
    } catch (e) {
        if (!isUniqueViolation(e)) throw e;
        if (e.constraint === "unique_email") {
            return res.status(409).json({ error: "email has already been registered with an account, please log in." });
        } else if (e.constraint === "unique_username") {
            return res.status(409).json({ error: "username already exists, please log in." }); 
        } else {
            throw e;
        }
    }
  } else {
    return res.status(400).json({ error: "Invalid input", fields: z.flattenError(result.error) });
  }
})
