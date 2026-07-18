package httptransport

import (
	"github.com/gin-gonic/gin"
	farmtypes "github.com/harshal5-dev/hydro-zen/services/farm-service/internal/farm_types"
)

type FarmTypesModule struct {
	handler *farmtypes.FarmTypesHandler
}

func newFarmTypesModule(handler *farmtypes.FarmTypesHandler) RouteModule {
	return &FarmTypesModule{handler: handler}
}

func (module *FarmTypesModule) RegisterPublicRoutes(public *gin.RouterGroup) {
	authGroup := public.Group("/farm-types")
	authGroup.GET("/", module.handler.ListFarmTypes)
}

func (module *FarmTypesModule) RegisterProtectedRoutes(private *gin.RouterGroup) {
	// authGroup := private.Group("/auth")
	// authGroup.GET("/me", module.handler.GetCurrentUser)
}
