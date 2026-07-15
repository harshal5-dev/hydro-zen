-- name: CreateCredential :one
INSERT INTO credentials (email_id, password_hash)
VALUES ($1, $2)
RETURNING id, email_id, password_hash, status, last_login_at, created_at, updated_at;

-- name: ExistsCredentialByEmail :one
SELECT EXISTS(SELECT 1 FROM credentials WHERE email_id = $1);