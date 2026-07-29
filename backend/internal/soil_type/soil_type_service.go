package soiltype

import (
	"context"

	"github.com/harshal5-dev/hydro-zen/backend/internal/repository"
)

type SoilTypeService interface {
	ListSoilTypes(context.Context) ([]SoilTypeRes, error)
}

type SoilTypeServiceImpl struct {
	repo repository.SoilTypesRepository
}

func NewSoilTypeService(repo repository.SoilTypesRepository) SoilTypeService {
	return &SoilTypeServiceImpl{
		repo: repo,
	}
}

func (s *SoilTypeServiceImpl) ListSoilTypes(ctx context.Context) ([]SoilTypeRes, error) {
	soilTypes, err := s.repo.ListSoilTypes(ctx)
	if err != nil {
		return nil, err
	}

	var soilTypeRes []SoilTypeRes
	for _, soilType := range soilTypes {
		soilTypeRes = append(soilTypeRes, SoilTypeRes{
			ID:                soilType.ID,
			Name:              soilType.Name,
			DisplayName:       soilType.DisplayName,
			Description:       soilType.Description,
			WaterRetention:    soilType.WaterRetention,
			Drainage:          soilType.Drainage,
			PhRange:           soilType.PhRange,
			NutrientRetention: soilType.NutrientRetention,
			BestFor:           soilType.BestFor,
			Challenges:        soilType.Challenges,
			AmendmentsNeeded:  soilType.AmendmentsNeeded,
		})
	}

	return soilTypeRes, nil
}
