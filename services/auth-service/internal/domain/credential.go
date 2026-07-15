package domain

import (
	"context"
	"time"

	"github.com/google/uuid"
	db "github.com/harshal5-dev/hydro-zen/services/auth-service/internal/database/gen"
)

type CredentialStatus string

const (
	CredentialActive   CredentialStatus = "active"
	CredentialInactive CredentialStatus = "inactive"
	CredentialLocked   CredentialStatus = "locked"
)

type Credential struct {
	ID           uuid.UUID
	EmailID      string
	PasswordHash string
	Status       CredentialStatus
	LastLoginAt  *time.Time
	CreatedAt    time.Time
	UpdatedAt    time.Time
}

func (c *Credential) IsActive() bool {
	return c.Status == CredentialActive
}

type CredentialRepository interface {
	Create(ctx context.Context, createCredentialParams db.CreateCredentialParams) (db.Credential, error)
}
