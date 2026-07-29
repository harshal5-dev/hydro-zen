package farmtype

import (
	"context"

	"github.com/harshal5-dev/hydro-zen/backend/internal/repository"
)

type FarmTypeService interface {
	ListFarmTypes(context.Context) ([]FarmTypeRes, error)
}

type FarmTypeServiceImpl struct {
	farmTypesRepo repository.FarmTypeRepository
}

func NewFarmTypesService(farmTypesRepo repository.FarmTypeRepository) FarmTypeService {
	return &FarmTypeServiceImpl{
		farmTypesRepo: farmTypesRepo,
	}
}

func (s *FarmTypeServiceImpl) ListFarmTypes(ctx context.Context) ([]FarmTypeRes, error) {
	list, err := s.farmTypesRepo.ListFarmTypes(ctx)
	if err != nil {
		return nil, err
	}

	farmTypes := toFarmTypes(list)

	return farmTypes, nil
}
