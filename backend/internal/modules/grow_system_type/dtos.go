package growsystemtype

import "github.com/google/uuid"

type GrowSystemTypeRes struct {
	ID                   uuid.UUID `json:"id"`
	Name                 string    `json:"name"`
	DisplayName          string    `json:"displayName"`
	Description          *string   `json:"description"`
	HowItWorks           *string   `json:"howItWorks"`
	WaterFlowType        string    `json:"waterFlowType"`
	PumpRequired         bool      `json:"pumpRequired"`
	AirPumpRequired      bool      `json:"airPumpRequired"`
	GrowingMediumNeeded  *string   `json:"growingMediumNeeded"`
	FailureRisk          string    `json:"failureRisk"`
	FailureWindowHours   *string   `json:"failureWindowHours"`
	IdealCrops           *string   `json:"idealCrops"`
	UnsuitableCrops      *string   `json:"unsuitableCrops"`
	MaintenanceLevel     string    `json:"maintenanceLevel"`
	SetupComplexity      string    `json:"setupComplexity"`
	CostLevel            string    `json:"costLevel"`
	PlantsPerSqMeter     *string   `json:"plantsPerSqMeter"`
	TypicalReservoirSize *string   `json:"typicalReservoirSize"`
}
