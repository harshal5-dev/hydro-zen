package app

import (
	"github.com/harshal5-dev/hydro-zen/backend/internal/config"
	db "github.com/harshal5-dev/hydro-zen/backend/internal/db/queries"
	farmtype "github.com/harshal5-dev/hydro-zen/backend/internal/farm_type"
	"github.com/harshal5-dev/hydro-zen/backend/internal/repository"
)

type Services struct {
	FarmTypes farmtype.FarmTypesService
}

type Handlers struct {
	FarmTypes farmtype.FarmTypesHandler
}

type Repositories struct {
	FarmTypes repository.FarmTypesRepository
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
		FarmTypes: repository.NewFarmTypesRepository(container.Store),
	}

	container.Services = Services{
		FarmTypes: farmtype.NewFarmTypesService(container.Repositories.FarmTypes),
	}

	container.Handlers = Handlers{
		FarmTypes: farmtype.NewFarmTypesHandler(container.Services.FarmTypes),
	}

	return container
}
