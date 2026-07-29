package repository

import (
	"context"
	db "github.com/harshal5-dev/hydro-zen/backend/internal/db/queries"
)

type FarmRepository interface {
	CreateFarm(context.Context, db.CreateFarmParams) (db.Farm, error)
}

type FarmRepositoryImpl struct {
	store db.Store
}

func NewRepository(store db.Store) FarmRepository {
	return &FarmRepositoryImpl{
		store: store,
	}
}

func (r FarmRepositoryImpl) CreateFarm(ctx context.Context, createFarmReq db.CreateFarmParams) (db.Farm, error) {
	farm, err := r.store.CreateFarm(ctx, createFarmReq)
	if err != nil {
		return db.Farm{}, err
	}
	return farm, nil
}
