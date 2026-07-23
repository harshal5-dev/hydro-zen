package repositories

import (
	"context"

	"github.com/harshal5-dev/hydro-zen/services/farm-service/internal/database"
	db "github.com/harshal5-dev/hydro-zen/services/farm-service/internal/database/gen"
)

type FarmRepository struct {
	store database.Store
}

func NewFarmRepository(store database.Store) *FarmRepository {
	return &FarmRepository{
		store: store,
	}
}

func (r FarmRepository) CreateFarm(ctx context.Context, createFarmReq db.CreateFarmParams) (db.Farm, error) {
	farm, err := r.store.CreateFarm(ctx, createFarmReq)
	if err != nil {
		return db.Farm{}, err
	}
	return farm, nil
}
