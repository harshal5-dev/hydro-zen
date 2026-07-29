package httptransport

import (
	"github.com/gin-gonic/gin"
	"github.com/harshal5-dev/hydro-zen/backend/internal/app"
	"github.com/harshal5-dev/hydro-zen/backend/internal/config"
	"github.com/harshal5-dev/hydro-zen/backend/internal/middlewares"
)

type Server struct {
	config    config.Config
	container *app.Container
	router    *gin.Engine
	modules   []RouteModule
}

func NewServer(container *app.Container) *Server {
	server := &Server{
		config:    container.Config,
		container: container,
	}

	server.configureModules()

	router := gin.Default()
	router.Use(middlewares.CorsMiddleware(server.config))

	server.setupRoutes(router)
	server.router = router

	return server
}

func (server *Server) Start() error {
	return server.router.Run(server.config.ServerAddress)
}

func (server *Server) configureModules() {
	server.modules = []RouteModule{
		newSystemModule(server.healthCheck),
		newFarmTypesModule(server.container.Handlers.FarmTypes),
		newSoilTypesModule(server.container.Handlers.SoilTypes),
		newGrowSystemTypeModule(server.container.Handlers.GrowSystemTypes),
	}
}
