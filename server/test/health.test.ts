import { app } from "../src/app.js";
import { it, expect, describe } from "vitest";
import request from "supertest";

describe('Test health', () => {
    it('Send single request to database', async () => {
        const res = await request(app).get("/health");
        expect(res.status).toBe(200);
        expect(res.body).toEqual({ status: "ok", db: "ok" });
    });
});