package app

import (
	"github.com/harshal5-dev/hydro-zen/services/farm-service/config"
	"github.com/harshal5-dev/hydro-zen/services/farm-service/internal/database"
	farmtypes "github.com/harshal5-dev/hydro-zen/services/farm-service/internal/farm_types"
	"github.com/harshal5-dev/hydro-zen/services/farm-service/internal/repositories"
)

type Services struct {
	FarmTypes *farmtypes.FarmTypesService
}

type Handlers struct {
	FarmTypes *farmtypes.FarmTypesHandler
}

type Repositories struct {
	FarmTypes *repositories.FarmTypesRepository
}

type Container struct {
	Config       config.Config
	Store        database.Store
	Services     Services
	Handlers     Handlers
	Repositories Repositories
}

func NewContainer(cfg config.Config, store database.Store) *Container {
	container := &Container{
		Config: cfg,
		Store:  store,
	}

	container.Repositories = Repositories{
		FarmTypes: repositories.NewFarmTypesRepository(container.Store),
	}

	container.Services = Services{
		FarmTypes: farmtypes.NewFarmTypesService(container.Repositories.FarmTypes),
	}

	container.Handlers = Handlers{
		FarmTypes: farmtypes.NewFarmTypesHandler(container.Services.FarmTypes),
	}

	return container
}
