package farmtypes

import "github.com/google/uuid"

type FarmTypeRes struct {
	ID                uuid.UUID `json:"id"`
	Name              string    `json:"name"`
	DisplayName       string    `json:"displayName"`
	Description       *string   `json:"description"`
	KeyConsiderations *string   `json:"keyConsiderations"`
	IdealHydroSystems *string   `json:"idealHydroSystems"`
	CommonSetupCosts  *string   `json:"commonSetupCosts"`
}
