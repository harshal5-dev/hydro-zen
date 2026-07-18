package repositories

import (
	"context"

	"github.com/harshal5-dev/hydro-zen/services/farm-service/internal/database"
	db "github.com/harshal5-dev/hydro-zen/services/farm-service/internal/database/gen"
)

type FarmTypesRepository struct {
	store database.Store
}

func NewFarmTypesRepository(store database.Store) *FarmTypesRepository {
	return &FarmTypesRepository{
		store: store,
	}
}

func (r *FarmTypesRepository) ListFarmTypes(ctx context.Context) ([]db.FarmType, error) {
	list, err := r.store.ListFarmTypes(ctx)
	if err != nil {
		return nil, err
	}

	return list, nil
}
