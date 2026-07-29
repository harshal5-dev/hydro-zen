package httptransport

import (
	"github.com/gin-gonic/gin"
	soiltype "github.com/harshal5-dev/hydro-zen/backend/internal/modules/soil_type"
)

type SoilTypesModule struct {
	handler soiltype.SoilTypeHandler
}

func newSoilTypesModule(handler soiltype.SoilTypeHandler) RouteModule {
	return &SoilTypesModule{handler: handler}
}

func (module *SoilTypesModule) RegisterPublicRoutes(public *gin.RouterGroup) {
	soilTypesGroup := public.Group("/soil-types")
	soilTypesGroup.GET("", module.handler.ListSoilTypes)
}

func (module *SoilTypesModule) RegisterProtectedRoutes(private *gin.RouterGroup) {
}
