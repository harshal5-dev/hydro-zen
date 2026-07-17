package domain

import (
	"time"

	"github.com/google/uuid"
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
