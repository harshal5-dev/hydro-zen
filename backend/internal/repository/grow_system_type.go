package repository

import (
	"context"

	db "github.com/harshal5-dev/hydro-zen/backend/internal/db/queries"
)

type GrowSystemTypeRepository interface {
	ListGrowSystemTypes(context.Context) ([]db.GrowSystemType, error)
}

type GrowSystemTypeRepositoryImpl struct {
	store db.Store
}

func NewGrowSystemTypesRepository(store db.Store) GrowSystemTypeRepository {
	return &GrowSystemTypeRepositoryImpl{
		store: store,
	}
}

func (r *GrowSystemTypeRepositoryImpl) ListGrowSystemTypes(ctx context.Context) ([]db.GrowSystemType, error) {
	list, err := r.store.ListGrowSystemTypes(ctx)
	if err != nil {
		return nil, err
	}

	return list, nil
}
