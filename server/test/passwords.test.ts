import { it, expect, describe } from "vitest";
import { hashPassword, verifyPassword } from "../src/auth/passwords.js";

describe('Test passwords', () => {
    it('Test password matching', async () => {
        const hash = await hashPassword("MinhIsHandsome");
        expect(await verifyPassword("MinhIsHandsome", hash)).toBe(true);
        expect(await verifyPassword("MinhIsNotHandsome", hash)).toBe(false);
        expect(await verifyPassword("MinhIsNotCool", hash)).toBe(false);
        expect(await hashPassword("MinhIsHandsome")).not.toBe(hash);
    });
});