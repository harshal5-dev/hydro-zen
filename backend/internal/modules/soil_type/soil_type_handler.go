package soiltype

import (
	"github.com/gin-gonic/gin"
	"github.com/harshal5-dev/hydro-zen/backend/pkg/response"
)

type SoilTypeHandler interface {
	ListSoilTypes(ctx *gin.Context)
}

type SoilTypeHandlerImpl struct {
	soilTypeService SoilTypeService
}

func NewSoilTypeHandler(soilTypeService SoilTypeService) SoilTypeHandler {
	return &SoilTypeHandlerImpl{
		soilTypeService: soilTypeService,
	}
}

func (h *SoilTypeHandlerImpl) ListSoilTypes(ctx *gin.Context) {
	list, err := h.soilTypeService.ListSoilTypes(ctx)
	if err != nil {
		response.InternalError(ctx, "unable to fetch soil types")
		return
	}

	response.OKTotal(ctx, list, response.NewTotal(len(list)))
}
