package auth

import (
	"context"
	"errors"

	db "github.com/harshal5-dev/hydro-zen/services/auth-service/internal/database/gen"
	"github.com/harshal5-dev/hydro-zen/services/auth-service/internal/repositories"
)

type AuthService struct {
	credentialRepo *repositories.CredentialRepository
}

func NewAuthService(credentialRepo *repositories.CredentialRepository) *AuthService {
	return &AuthService{
		credentialRepo: credentialRepo,
	}
}

func (s *AuthService) Register(ctx context.Context, registerRequest RegisterRequest) error {
	exists, err := s.credentialRepo.ExistsByEmail(ctx, registerRequest.EmailID)
	if err != nil {
		return err
	}
	if exists {
		return errors.New("email already exists")
	}

	_, err = s.credentialRepo.Create(ctx, db.CreateCredentialParams{
		EmailID:      registerRequest.EmailID,
		PasswordHash: registerRequest.Password,
	})

	if err != nil {
		return err
	}

	return nil
}
