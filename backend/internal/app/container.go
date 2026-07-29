package app

import (
	"github.com/harshal5-dev/hydro-zen/backend/internal/config"
	db "github.com/harshal5-dev/hydro-zen/backend/internal/db/queries"
	farmtype "github.com/harshal5-dev/hydro-zen/backend/internal/modules/farm_type"
	growsystemtype "github.com/harshal5-dev/hydro-zen/backend/internal/modules/grow_system_type"
	soiltype "github.com/harshal5-dev/hydro-zen/backend/internal/modules/soil_type"
	"github.com/harshal5-dev/hydro-zen/backend/internal/repository"
)

type Services struct {
	FarmTypes       farmtype.FarmTypeService
	SoilTypes       soiltype.SoilTypeService
	GrowSystemTypes growsystemtype.GrowSystemTypeService
}

type Handlers struct {
	FarmTypes       farmtype.FarmTypeHandler
	SoilTypes       soiltype.SoilTypeHandler
	GrowSystemTypes growsystemtype.GrowSystemTypeHandler
}

type Repositories struct {
	FarmTypes       repository.FarmTypeRepository
	SoilTypes       repository.SoilTypesRepository
	GrowSystemTypes repository.GrowSystemTypeRepository
}

type Container struct {
	Config       config.Config
	Store        db.Store
	Services     Services
	Handlers     Handlers
	Repositories Repositories
}

func NewContainer(cfg config.Config, store db.Store) *Container {
	container := &Container{
		Config: cfg,
		Store:  store,
	}

	container.Repositories = Repositories{
		FarmTypes:       repository.NewFarmTypesRepository(container.Store),
		SoilTypes:       repository.NewSoilTypesRepository(container.Store),
		GrowSystemTypes: repository.NewGrowSystemTypesRepository(container.Store),
	}

	container.Services = Services{
		FarmTypes:       farmtype.NewFarmTypesService(container.Repositories.FarmTypes),
		SoilTypes:       soiltype.NewSoilTypeService(container.Repositories.SoilTypes),
		GrowSystemTypes: growsystemtype.NewGrowSystemTypeService(container.Repositories.GrowSystemTypes),
	}

	container.Handlers = Handlers{
		FarmTypes:       farmtype.NewFarmTypesHandler(container.Services.FarmTypes),
		SoilTypes:       soiltype.NewSoilTypeHandler(container.Services.SoilTypes),
		GrowSystemTypes: growsystemtype.NewGrowSystemTypeHandler(container.Services.GrowSystemTypes),
	}

	return container
}
