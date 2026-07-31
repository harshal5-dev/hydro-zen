package httptransport

import (
	"github.com/gin-gonic/gin"
	growsystemtypehttp "github.com/harshal5-dev/hydro-zen/backend/internal/modules/grow_system_type/http"
	farmtypehttp "github.com/harshal5-dev/hydro-zen/backend/internal/modules/farm_type/http"
	soiltypehttp "github.com/harshal5-dev/hydro-zen/backend/internal/modules/soil_type/http"
)

func (server *Server) setupRoutes(router *gin.Engine) {
	api := router.Group("/api/v1")
	public := api.Group("")
	protected := api.Group("")

	api.GET("/health", server.healthCheck)

	farmtypehttp.Register(public, protected, server.container.Handlers.FarmTypes)
	soiltypehttp.Register(public, protected, server.container.Handlers.SoilTypes)
	growsystemtypehttp.Register(public, protected, server.container.Handlers.GrowSystemTypes)
}