package farmtype

import (
	"github.com/gin-gonic/gin"
	"github.com/harshal5-dev/hydro-zen/backend/pkg/response"
)

type FarmTypesHandler interface {
	ListFarmTypes(*gin.Context)
}

type FarmTypesHandlerImpl struct {
	farmTypesService FarmTypesService
}

func NewFarmTypesHandler(farmTypesService FarmTypesService) FarmTypesHandler {
	return &FarmTypesHandlerImpl{
		farmTypesService: farmTypesService,
	}
}

func (h *FarmTypesHandlerImpl) ListFarmTypes(ctx *gin.Context) {
	list, err := h.farmTypesService.ListFarmTypes(ctx)
	if err != nil {
		response.InternalError(ctx, "unable to fetch farmTypes")
		return
	}

	response.OKTotal(ctx, list, response.NewTotal(len(list)))
}
