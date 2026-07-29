package httptransport

import (
	"github.com/gin-gonic/gin"
	growSystemType "github.com/harshal5-dev/hydro-zen/backend/internal/modules/grow_system_type"
)

type GrowSystemTypeModule struct {
	handler growSystemType.GrowSystemTypeHandler
}

func newGrowSystemTypeModule(handler growSystemType.GrowSystemTypeHandler) RouteModule {
	return &GrowSystemTypeModule{handler: handler}
}

func (module *GrowSystemTypeModule) RegisterPublicRoutes(public *gin.RouterGroup) {
	growSystemTypesGroup := public.Group("/grow-system-types")
	growSystemTypesGroup.GET("", module.handler.ListGrowSystemTypes)
}

func (module *GrowSystemTypeModule) RegisterProtectedRoutes(private *gin.RouterGroup) {
}
