package repository

import (
	"context"

	"github.com/harshal5-dev/hydro-zen/backend/internal/repository/sqlc"
)

type FarmRepository interface {
	CreateFarm(context.Context, sqlc.CreateFarmParams) (sqlc.Farm, error)
}

type FarmRepositoryImpl struct {
	store Store
}

func NewRepository(store Store) FarmRepository {
	return &FarmRepositoryImpl{
		store: store,
	}
}

func (r FarmRepositoryImpl) CreateFarm(ctx context.Context, createFarmReq sqlc.CreateFarmParams) (sqlc.Farm, error) {
	farm, err := r.store.CreateFarm(ctx, createFarmReq)
	if err != nil {
		return sqlc.Farm{}, err
	}
	return farm, nil
}
