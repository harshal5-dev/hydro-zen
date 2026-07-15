CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE credentials (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email_id         VARCHAR(500) NOT NULL UNIQUE,
    password_hash VARCHAR(1000) NOT NULL,
    status        VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'locked')),
    last_login_at TIMESTAMPTZ,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_credentials_email ON credentials(email_id);