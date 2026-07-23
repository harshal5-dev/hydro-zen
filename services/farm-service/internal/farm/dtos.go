package farm

import (
	"time"

	"github.com/google/uuid"
)

type FarmReq struct {
	FarmTypeID uuid.UUID `json:"farmTypeId"`
	Name       string    `json:"name"`
	Location   *string   `json:"location"`
	TotalArea  float64   `json:"totalArea"`
	AreaUnit   *string   `json:"areaUnit"`
	Notes      *string   `json:"notes"`
}

type FarmRes struct {
	ID         uuid.UUID `json:"id"`
	FarmTypeID uuid.UUID `json:"farmTypeId"`
	Name       string    `json:"name"`
	Location   *string   `json:"location"`
	TotalArea  float64   `json:"totalArea"`
	AreaUnit   *string   `json:"areaUnit"`
	Notes      *string   `json:"notes"`
	IsActive   bool      `json:"isActive"`
	CreatedAt  time.Time `json:"createdAt"`
	UpdatedAt  time.Time `json:"updatedAt"`
}
