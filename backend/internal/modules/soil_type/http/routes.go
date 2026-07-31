package soiltypehttp

import (
	"github.com/gin-gonic/gin"
	"github.com/harshal5-dev/hydro-zen/backend/internal/modules/soil_type"
)

func Register(public, protected *gin.RouterGroup, h soiltype.SoilTypeHandler) {
	g := public.Group("/soil-types")
	g.GET("", h.ListSoilTypes)
}