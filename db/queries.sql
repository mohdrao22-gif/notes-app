-- 1. Select all notes.
SELECT * FROM notes;

-- 2. Select all notes for test-user.
SELECT * FROM notes WHERE user_id = 'test-user';

-- 3. Insert a new note for user2.
INSERT INTO notes (user_id, title, body) VALUES ('user2', 'Note for user2', 'Hello') RETURNING *;

-- 4. Update the title of note id = 1.
UPDATE notes SET title = 'Updated title' WHERE id = 1 RETURNING *;

-- 5. Delete the note where id = 2.
DELETE FROM notes WHERE id = 2 RETURNING *;

-- 6. Count how many notes test-user has.
SELECT COUNT(*) FROM notes WHERE user_id = 'test-user';

-- 7. Select all notes ordered by created_at (newest first).
SELECT * FROM notes ORDER BY created_at DESC;

-- 8. Select the title and body of notes where the title contains 'first'.
SELECT title, body FROM notes WHERE title LIKE '%first%';

-- 9. Update all notes belonging to user2 to belong to test-user.
UPDATE notes SET user_id = 'test-user' WHERE user_id = 'user2' RETURNING *;

-- 10. Delete all notes for test-user.
DELETE FROM notes WHERE user_id = 'test-user' RETURNING *;