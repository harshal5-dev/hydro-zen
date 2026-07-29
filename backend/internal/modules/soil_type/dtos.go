package soiltype

import "github.com/google/uuid"

type SoilTypeRes struct {
	ID                uuid.UUID `json:"id"`
	Name              string    `json:"name"`
	DisplayName       string    `json:"displayName"`
	Description       *string   `json:"description"`
	WaterRetention    string    `json:"waterRetention"`
	Drainage          string    `json:"drainage"`
	PhRange           *string   `json:"phRange"`
	NutrientRetention *string   `json:"nutrientRetention"`
	BestFor           *string   `json:"bestFor"`
	Challenges        *string   `json:"challenges"`
	AmendmentsNeeded  *string   `json:"amendmentsNeeded"`
}
