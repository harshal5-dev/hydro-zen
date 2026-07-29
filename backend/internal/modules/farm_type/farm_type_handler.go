package farmtype

import (
	"github.com/gin-gonic/gin"
	"github.com/harshal5-dev/hydro-zen/backend/pkg/response"
)

type FarmTypeHandler interface {
	ListFarmTypes(*gin.Context)
}

type FarmTypeHandlerImpl struct {
	farmTypesService FarmTypeService
}

func NewFarmTypesHandler(farmTypesService FarmTypeService) FarmTypeHandler {
	return &FarmTypeHandlerImpl{
		farmTypesService: farmTypesService,
	}
}

func (h *FarmTypeHandlerImpl) ListFarmTypes(ctx *gin.Context) {
	list, err := h.farmTypesService.ListFarmTypes(ctx)
	if err != nil {
		response.InternalError(ctx, "unable to fetch farmTypes")
		return
	}

	response.OKTotal(ctx, list, response.NewTotal(len(list)))
}
