package growsystemtype

import (
	"context"

	"github.com/harshal5-dev/hydro-zen/backend/internal/repository"
)

type GrowSystemTypeService interface {
	ListGrowSystemTypes(context.Context) ([]GrowSystemTypeRes, error)
}

type GrowSystemTypeServiceImpl struct {
	growSystemTypeRepo repository.GrowSystemTypeRepository
}

func NewGrowSystemTypeService(repo repository.GrowSystemTypeRepository) GrowSystemTypeService {
	return &GrowSystemTypeServiceImpl{
		growSystemTypeRepo: repo,
	}
}

func (s *GrowSystemTypeServiceImpl) ListGrowSystemTypes(ctx context.Context) ([]GrowSystemTypeRes, error) {
	growSystemTypes, err := s.growSystemTypeRepo.ListGrowSystemTypes(ctx)
	if err != nil {
		return nil, err
	}

	return toGrowSystemTypes(growSystemTypes), nil
}
