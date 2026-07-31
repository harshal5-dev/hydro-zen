package farmtypehttp

import (
	"github.com/gin-gonic/gin"
	"github.com/harshal5-dev/hydro-zen/backend/internal/modules/farm_type"
)

func Register(public, protected *gin.RouterGroup, h farmtype.FarmTypeHandler) {
	g := public.Group("/farm-types")
	g.GET("", h.ListFarmTypes)
}