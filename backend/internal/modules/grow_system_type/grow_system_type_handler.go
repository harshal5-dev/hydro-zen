package growsystemtype

import (
	"github.com/gin-gonic/gin"
	"github.com/harshal5-dev/hydro-zen/backend/pkg/response"
)

type GrowSystemTypeHandler interface {
	ListGrowSystemTypes(*gin.Context)
}

type GrowSystemTypeHandlerImpl struct {
	growSystemTypeService GrowSystemTypeService
}

func NewGrowSystemTypeHandler(service GrowSystemTypeService) GrowSystemTypeHandler {
	return &GrowSystemTypeHandlerImpl{
		growSystemTypeService: service,
	}
}

func (h *GrowSystemTypeHandlerImpl) ListGrowSystemTypes(ctx *gin.Context) {
	list, err := h.growSystemTypeService.ListGrowSystemTypes(ctx)
	if err != nil {
		response.InternalError(ctx, "unable to fetch grow system types")
		return
	}

	response.OKTotal(ctx, list, response.NewTotal(len(list)))
}
