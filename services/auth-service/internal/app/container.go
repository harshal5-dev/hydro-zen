package app

import (
	"github.com/harshal5-dev/hydro-zen/services/auth-service/internal/config"
	"github.com/harshal5-dev/hydro-zen/services/auth-service/internal/database"
)

type Services struct {
}

type Handlers struct{}

type Container struct {
	Config   config.Config
	Store    database.Store
	Services Services
	Handlers Handlers
}

func NewContainer(cfg config.Config, store database.Store) *Container {
	container := &Container{
		Config: cfg,
		Store:  store,
	}

	container.Services = Services{}

	container.Handlers = Handlers{}

	return container
}
