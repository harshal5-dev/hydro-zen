package farmtype

import (
	"context"

	"github.com/harshal5-dev/hydro-zen/backend/internal/repository"
)

type FarmTypesService interface {
	ListFarmTypes(context.Context) ([]FarmTypeRes, error)
}

type FarmTypesServiceImpl struct {
	farmTypesRepo repository.FarmTypesRepository
}

func NewFarmTypesService(farmTypesRepo repository.FarmTypesRepository) FarmTypesService {
	return &FarmTypesServiceImpl{
		farmTypesRepo: farmTypesRepo,
	}
}

func (s *FarmTypesServiceImpl) ListFarmTypes(ctx context.Context) ([]FarmTypeRes, error) {
	list, err := s.farmTypesRepo.ListFarmTypes(ctx)
	if err != nil {
		return nil, err
	}

	farmTypes := toFarmTypes(list)

	return farmTypes, nil
}
