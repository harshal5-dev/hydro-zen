package httptransport

import (
	"github.com/gin-gonic/gin"
	farmtype "github.com/harshal5-dev/hydro-zen/backend/internal/modules/farm_type"
)

type FarmTypesModule struct {
	handler farmtype.FarmTypeHandler
}

func newFarmTypesModule(handler farmtype.FarmTypeHandler) RouteModule {
	return &FarmTypesModule{handler: handler}
}

func (module *FarmTypesModule) RegisterPublicRoutes(public *gin.RouterGroup) {
	farmTypesGroup := public.Group("/farm-types")
	farmTypesGroup.GET("", module.handler.ListFarmTypes)
}

func (module *FarmTypesModule) RegisterProtectedRoutes(private *gin.RouterGroup) {
}
