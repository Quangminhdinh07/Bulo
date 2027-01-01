import { DatabaseError } from "pg";

export function isUniqueViolation(err: unknown): err is DatabaseError {
    if (err instanceof DatabaseError && err.code === "23505") {
        return true;
    }
    return false;
}