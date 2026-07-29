package repository

import (
	"context"

	db "github.com/harshal5-dev/hydro-zen/backend/internal/db/queries"
)

type SoilTypesRepository interface {
	ListSoilTypes(context.Context) ([]db.SoilType, error)
}

type SoilTypesRepositoryImpl struct {
	store db.Store
}

func NewSoilTypesRepository(store db.Store) SoilTypesRepository {
	return &SoilTypesRepositoryImpl{
		store: store,
	}
}

func (r *SoilTypesRepositoryImpl) ListSoilTypes(ctx context.Context) ([]db.SoilType, error) {
	list, err := r.store.ListSoilTypes(ctx)
	if err != nil {
		return nil, err
	}

	return list, nil
}
