package httptransport

import (
	"github.com/gin-gonic/gin"
	farmtype "github.com/harshal5-dev/hydro-zen/backend/internal/farm_type"
)

type FarmTypesModule struct {
	handler farmtype.FarmTypesHandler
}

func newFarmTypesModule(handler farmtype.FarmTypesHandler) RouteModule {
	return &FarmTypesModule{handler: handler}
}

func (module *FarmTypesModule) RegisterPublicRoutes(public *gin.RouterGroup) {
	farmTypesGroup := public.Group("/farm-types")
	farmTypesGroup.GET("", module.handler.ListFarmTypes)
}

func (module *FarmTypesModule) RegisterProtectedRoutes(private *gin.RouterGroup) {
	// authGroup := private.Group("/auth")
	// authGroup.GET("/me", module.handler.GetCurrentUser)
}
