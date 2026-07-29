package repository

import (
	"context"

	db "github.com/harshal5-dev/hydro-zen/backend/internal/db/queries"
)

type FarmTypeRepository interface {
	ListFarmTypes(context.Context) ([]db.FarmType, error)
}

type FarmTypeRepositoryImpl struct {
	store db.Store
}

func NewFarmTypesRepository(store db.Store) FarmTypeRepository {
	return &FarmTypeRepositoryImpl{
		store: store,
	}
}

func (r *FarmTypeRepositoryImpl) ListFarmTypes(ctx context.Context) ([]db.FarmType, error) {
	list, err := r.store.ListFarmTypes(ctx)
	if err != nil {
		return nil, err
	}

	return list, nil
}
