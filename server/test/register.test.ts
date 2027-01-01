import { app } from "../src/app.js";
import { it, expect, describe } from "vitest";
import request from "supertest";

describe('Test register', () => {
    it('Make valid user', async () => {
        const res = await request(app).post("/auth/register").send({
            username: "michael07",
            display_name: "michael",
            email: "michael@yahoo.com",
            password: "wakanda forever",
        });
        expect(res.status).toBe(201);
        expect(res.body).toEqual({
            id: expect.any(String),
            username: "michael07",
            display_name: "michael",
            email: "michael@yahoo.com",
            created_at: expect.any(String),
        });
    });
    it('Make multiple valid users', async () => {
        const first = await request(app).post("/auth/register").send({
            username: "michael07",
            display_name: "michael",
            email: "michael@yahoo.com",
            password: "wakanda forever",
        });
        expect(first.status).toBe(201);
        const second = await request(app).post("/auth/register").send({
            username: "michael08",
            display_name: "michael",
            email: "michaelD@yahoo.com",
            password: "wakanda forever",
        });
        expect(second.status).toBe(201);
        const third = await request(app).post("/auth/register").send({
            username: "michael09",
            display_name: "michael",
            email: "michaelDinh@yahoo.com",
            password: "wakanda forever",
        });
        expect(third.status).toBe(201);
        expect(third.body).toEqual({
            id: expect.any(String),
            username: "michael09",
            display_name: "michael",
            email: "michaeldinh@yahoo.com",
            created_at: expect.any(String),
        });
    });
    it('Duplicate username/email', async () => {
        const first = await request(app).post("/auth/register").send({
            username: "michael07",
            display_name: "michael",
            email: "michael@yahoo.com",
            password: "wakanda forever",
        });
        expect(first.status).toBe(201);
        const second = await request(app).post("/auth/register").send({
            username: "michael07",
            display_name: "michaelD",
            email: "michaelD@yahoo.com",
            password: "avengers",
        });
        expect(second.status).toBe(409);
        expect(second.body.error).toBe("username already exists, please log in.");
        const third = await request(app).post("/auth/register").send({
            username: "alan007",
            display_name: "Alan",
            email: "michael@yahoo.com",
            password: "wakanda forever",
        });
        expect(third.status).toBe(409);
        expect(third.body.error).toBe("email has already been registered with an account, please log in.");
    });
    it('Case sensitivity & trailing spaces', async () => {
        const first = await request(app).post("/auth/register").send({
            username: "michael07",
            display_name: "michael",
            email: "michael@yahoo.com",
            password: "wakanda forever",
        });
        expect(first.status).toBe(201);
        const second = await request(app).post("/auth/register").send({
            username: "   michael07   ",
            display_name: "michaelD",
            email: "michaelD@yahoo.com",
            password: "avengers",
        });
        expect(second.status).toBe(409);
        expect(second.body.error).toBe("username already exists, please log in.");
        const third = await request(app).post("/auth/register").send({
            username: "alan007",
            display_name: "Alan",
            email: "    MICHAEL@yahoo.com ",
            password: "wakanda forever",
        });
        expect(third.status).toBe(409);
        expect(third.body.error).toBe("email has already been registered with an account, please log in.");
    });
    it('Invalid inputs', async () => {
        const first = await request(app).post("/auth/register").send({
            username: "michael07",
            display_name: "michael",
            email: "michael@yahoo.com",
            password: "wakanda forever",
        });
        expect(first.status).toBe(201);
        const second = await request(app).post("/auth/register").send({
            username: "michaelD@",
            display_name: "michaelD",
            email: "michaelD@yahoo.com",
            password: "avengersendgame",
        });
        expect(second.status).toBe(400);
        expect(second.body.fields.fieldErrors.username).toBeDefined();
        expect(second.body.fields.fieldErrors.password).toBeUndefined();
        const third = await request(app).post("/auth/register").send({
            username: "alan007",
            display_name: "",
            email: "michael@yahoo.com",
            password: "wakanda forever",
        });
        expect(third.status).toBe(400);
        expect(third.body.fields.fieldErrors.display_name).toBeDefined();
        const fourth = await request(app).post("/auth/register").send({
            username: "alan008",
            display_name: "yayay",
            email: "michael",
            password: "wakanda forever",
        });
        expect(fourth.status).toBe(400);
        expect(fourth.body.fields.fieldErrors.email).toBeDefined();
        const fifth = await request(app).post("/auth/register").send({
            username: "alan009",
            display_name: "ayaya",
            email: "michaeldd@yahoo.com",
            password: "short",
        });
        expect(fifth.status).toBe(400);
        expect(fifth.body.fields.fieldErrors.password).toBeDefined();
    });
    it('Missing mandatory field', async () => {
        const first = await request(app).post("/auth/register").send({
            username: "michael07",
            display_name: "michael",
            email: "michael@yahoo.com",
            password: "wakanda forever",
        });
        expect(first.status).toBe(201);
        const second = await request(app).post("/auth/register").send({
            display_name: "michaelD",
            email: "michaelD@yahoo.com",
            password: "avengersendgame",
        });
        expect(second.status).toBe(400);
        expect(second.body.fields.fieldErrors.username).toBeDefined();
    });
});