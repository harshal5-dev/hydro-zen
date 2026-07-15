-- name: CreateCredential :one
INSERT INTO credentials (email, password_hash)
VALUES ($1, $2)
RETURNING id, email, password_hash, status, last_login_at, created_at, updated_at;