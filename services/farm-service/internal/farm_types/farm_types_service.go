package farmtypes

import (
	"context"

	"github.com/harshal5-dev/hydro-zen/services/farm-service/internal/repositories"
)

type FarmTypesService struct {
	farmTypesRepo *repositories.FarmTypesRepository
}

func NewFarmTypesService(farmTypesRepo *repositories.FarmTypesRepository) *FarmTypesService {
	return &FarmTypesService{
		farmTypesRepo: farmTypesRepo,
	}
}

func (s *FarmTypesService) ListFarmTypes(ctx context.Context) ([]FarmTypeRes, error) {
	list, err := s.farmTypesRepo.ListFarmTypes(ctx)
	if err != nil {
		return nil, err
	}

	farmTypes := make([]FarmTypeRes, len(list))
	for i, farmType := range list {
		farmTypes[i] = FarmTypeRes{
			ID:                farmType.ID,
			Name:              farmType.Name,
			DisplayName:       farmType.DisplayName,
			Description:       farmType.Description,
			KeyConsiderations: farmType.KeyConsiderations,
			IdealHydroSystems: farmType.IdealHydroSystems,
			CommonSetupCosts:  farmType.CommonSetupCosts,
		}
	}

	return farmTypes, nil
}
