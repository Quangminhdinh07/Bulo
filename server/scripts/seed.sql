-- Fills the DEV database (bulo) with fake data. Never run it against anything real:
-- the first statement deletes every row.
--
-- Run with:  npm run seed
-- Safe to run again: it wipes and rebuilds the same data each time.

BEGIN;

TRUNCATE users, friendships, friend_requests, posts, feed_entries, refresh_tokens
  RESTART IDENTITY CASCADE;

-- 50 users: user1 ... user50 (ids 1..50, because of RESTART IDENTITY).
-- password_hash is a placeholder: nobody can log in as these users until
-- Phase 3, when you can replace it with a real hash.
INSERT INTO users (username, email, password_hash, display_name, created_at)
SELECT
  'user' || i,
  'user' || i || '@example.com',
  'not-a-real-hash',
  'User ' || i,
  now() - interval '60 days' + i * interval '1 hour'
FROM generate_series(1, 50) AS i;

-- Friendships: each user is friends with the next 5 users (1-2, 1-3 ... 1-6, 2-3 ...).
-- user_a_id < user_b_id always, matching your CHECK constraint.
INSERT INTO friendships (user_a_id, user_b_id)
SELECT a, b
FROM generate_series(1, 50) AS a
CROSS JOIN generate_series(1, 5) AS step
CROSS JOIN LATERAL (SELECT a + step AS b) AS pair
WHERE b <= 50;

-- A few pending friend requests between users who aren't friends yet.
INSERT INTO friend_requests (sender_id, receiver_id)
SELECT i, i + 10
FROM generate_series(1, 10) AS i;

-- Posts: 20 per user, at random times over the last 30 days.
INSERT INTO posts (sender_id, storage_key, caption, created_at)
SELECT
  u,
  'seed/user' || u || '/photo' || n || '.jpg',
  CASE WHEN random() < 0.5 THEN 'photo ' || n ELSE NULL END,
  now() - random() * interval '30 days'
FROM generate_series(1, 50) AS u
CROSS JOIN generate_series(1, 20) AS n;

-- Fan-out: every post goes into the feed of every friend of its sender.
-- A friendship is stored once as (a, b), so look it up from both sides.
-- The feed entry copies the post's created_at so the feed is ordered by post time.
INSERT INTO feed_entries (post_id, recipient_id, created_at)
SELECT p.id, f.friend_id, p.created_at
FROM posts p
JOIN (
  SELECT user_a_id AS user_id, user_b_id AS friend_id FROM friendships
  UNION ALL
  SELECT user_b_id AS user_id, user_a_id AS friend_id FROM friendships
) AS f ON f.user_id = p.sender_id;

COMMIT;

SELECT
  (SELECT count(*) FROM users)           AS users,
  (SELECT count(*) FROM friendships)     AS friendships,
  (SELECT count(*) FROM friend_requests) AS requests,
  (SELECT count(*) FROM posts)           AS posts,
  (SELECT count(*) FROM feed_entries)    AS feed_entries;
