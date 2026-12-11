import { pool } from "../src/db.js";
import { it, expect, describe } from "vitest";

describe('Test reset', () => {
    it('Make one user', async () => {
        await pool.query(`
            INSERT INTO Users (username, email, password_hash, display_name)
            VALUES ('minh', 'minh@gmail.com', 'abc', 'michael')`);
        const counted = await pool.query("SELECT count(*) FROM Users");
        expect(counted.rows[0].count).toBe("1");
        const id = await pool.query("SELECT (id) from Users");
        expect(id.rows[0].id).toBe("1");
    });

    it('After refresh', async () => {
        const response = await pool.query("SELECT count(*) FROM Users");
        expect(response.rows[0].count).toBe("0");
    });
});