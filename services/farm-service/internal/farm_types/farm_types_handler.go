package farmtypes

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
)

type FarmTypesHandler struct {
	farmTypesService *FarmTypesService
}

func NewFarmTypesHandler(farmTypesService *FarmTypesService) *FarmTypesHandler {
	return &FarmTypesHandler{
		farmTypesService: farmTypesService,
	}
}

func (h *FarmTypesHandler) ListFarmTypes(ctx *gin.Context) {
	list, err := h.farmTypesService.ListFarmTypes(ctx)
	if err != nil {
		log.Printf("Error fetching farm types: %v", err)
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "unable to fetch farmTypes"})
		return
	}

	ctx.JSON(http.StatusOK, list)
}
