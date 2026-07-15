package app

import (
	"github.com/harshal5-dev/hydro-zen/services/auth-service/internal/auth"
	"github.com/harshal5-dev/hydro-zen/services/auth-service/internal/config"
	"github.com/harshal5-dev/hydro-zen/services/auth-service/internal/database"
	"github.com/harshal5-dev/hydro-zen/services/auth-service/internal/repositories"
)

type Services struct {
	AuthService *auth.AuthService
}

type Handlers struct {
	AuthHandler *auth.AuthHandler
}

type Repositories struct {
	credentialRepo *repositories.CredentialRepository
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
		credentialRepo: repositories.NewCredentialRepository(store),
	}

	container.Services = Services{
		AuthService: auth.NewAuthService(container.Repositories.credentialRepo),
	}

	container.Handlers = Handlers{
		AuthHandler: auth.NewAuthHandler(container.Services.AuthService),
	}

	return container
}
