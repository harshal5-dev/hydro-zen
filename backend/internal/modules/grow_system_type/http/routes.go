package growsystemtypehttp

import (
	"github.com/gin-gonic/gin"
	"github.com/harshal5-dev/hydro-zen/backend/internal/modules/grow_system_type"
)

func Register(public, protected *gin.RouterGroup, h growsystemtype.GrowSystemTypeHandler) {
	g := public.Group("/grow-system-types")
	g.GET("", h.ListGrowSystemTypes)
}
