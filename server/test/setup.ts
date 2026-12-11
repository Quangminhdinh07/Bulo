import { beforeEach, afterAll } from "vitest";
import { pool } from "../src/db.js"

beforeEach(async () => {
    await pool.query("TRUNCATE TABLE feed_entries, posts, refresh_tokens, friend_requests, friendships, users RESTART IDENTITY CASCADE");
});

afterAll(async () => {
    await pool.end();
});