package repositories

import (
	"context"

	"github.com/harshal5-dev/hydro-zen/services/auth-service/internal/database"
	db "github.com/harshal5-dev/hydro-zen/services/auth-service/internal/database/gen"
)

type CredentialRepository struct {
	store database.Store
}

func NewCredentialRepository(store database.Store) *CredentialRepository {
	return &CredentialRepository{
		store: store,
	}
}

func (r *CredentialRepository) Create(ctx context.Context, createCredentialParams db.CreateCredentialParams) (db.Credential, error) {
	credential, err := r.store.CreateCredential(ctx, createCredentialParams)
	if err != nil {
		return db.Credential{}, err
	}
	return credential, nil
}

func (r *CredentialRepository) ExistsByEmail(ctx context.Context, email string) (bool, error) {
	exists, err := r.store.ExistsCredentialByEmail(ctx, email)
	if err != nil {
		return false, err
	}
	return exists, nil
}
