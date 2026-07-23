package farm

import (
	"github.com/harshal5-dev/hydro-zen/services/farm-service/internal/repositories"
)

type FarmService struct {
	farmRepo *repositories.FarmRepository
}

func NewFarmService(farmRepo *repositories.FarmRepository) *FarmService {
	return &FarmService{
		farmRepo: farmRepo,
	}
}

// type CreateFarmParams struct {
// 	FarmTypeID uuid.UUID
// 	Name       string
// 	Location   *string
// 	TotalArea  pgtype.Numeric
// 	AreaUnit   *string
// 	Notes      *string
// }

// func (s *FarmService) CreateFarm(ctx context.Context, createFarmReq FarmReq) (FarmRes, err error) {
// 	farm, err := s.farmRepo.CreateFarm(ctx, db.CreateFarmParams{
// 		Name:       createFarmReq.Name,
// 		FarmTypeID: createFarmReq.FarmTypeID,
// 		Location:   createFarmReq.Location,
// 		TotalArea:  pgtype.Numeric{Int: int64(createFarmReq.TotalArea)},
// 		AreaUnit:   createFarmReq.AreaUnit,
// 		Notes:      createFarmReq.Notes,
// 	})
// 	if err != nil {
// 		return FarmRes{}, err
// 	}

// 	err = errors.New("notfin")
// 	return FarmRes{
// 		ID:         farm.ID,
// 		FarmTypeID: farm.FarmTypeID,
// 		Name:       farm.Name,
// 		Location:   farm.Location,
// 		TotalArea:  farm.TotalArea,
// 		AreaUnit:   farm.AreaUnit,
// 		Notes:      farm.Notes,
// 	}, nil
// }
