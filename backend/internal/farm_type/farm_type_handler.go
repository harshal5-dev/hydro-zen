package farmtype

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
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
		log.Printf("Error fetching farm types: %v", err)
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "unable to fetch farmTypes"})
		return
	}

	ctx.JSON(http.StatusOK, list)
}
