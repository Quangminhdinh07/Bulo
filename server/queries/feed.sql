SELECT p.id as post_id, p.storage_key,
    p.caption, u.username as sender_username, f.created_at as arrived_at
from Feed_entries f
JOIN Posts p
ON p.id = f.post_id
JOIN Users u
ON p.sender_id = u.id
WHERE f.recipient_id = 1
ORDER BY f.created_at DESC, f.post_id DESC
LIMIT 20;