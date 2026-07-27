package repository

import (
	"context"

	db "github.com/harshal5-dev/hydro-zen/backend/internal/db/queries"
)

type FarmTypesRepository interface {
	ListFarmTypes(context.Context) ([]db.FarmType, error)
}

type FarmTypesRepositoryImpl struct {
	store db.Store
}

func NewFarmTypesRepository(store db.Store) FarmTypesRepository {
	return &FarmTypesRepositoryImpl{
		store: store,
	}
}

func (r *FarmTypesRepositoryImpl) ListFarmTypes(ctx context.Context) ([]db.FarmType, error) {
	list, err := r.store.ListFarmTypes(ctx)
	if err != nil {
		return nil, err
	}

	return list, nil
}
