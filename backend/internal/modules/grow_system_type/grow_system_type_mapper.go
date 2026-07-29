package growsystemtype

import db "github.com/harshal5-dev/hydro-zen/backend/internal/db/queries"

func toGrowSystemTypeRes(gst db.GrowSystemType) GrowSystemTypeRes {
	return GrowSystemTypeRes{
		ID:                   gst.ID,
		Name:                 gst.Name,
		DisplayName:          gst.DisplayName,
		Description:          gst.Description,
		HowItWorks:           gst.HowItWorks,
		WaterFlowType:        gst.WaterFlowType,
		PumpRequired:         gst.PumpRequired,
		AirPumpRequired:      gst.AirPumpRequired,
		GrowingMediumNeeded:  gst.GrowingMediumNeeded,
		FailureRisk:          gst.FailureRisk,
		FailureWindowHours:   gst.FailureWindowHours,
		IdealCrops:           gst.IdealCrops,
		UnsuitableCrops:      gst.UnsuitableCrops,
		MaintenanceLevel:     gst.MaintenanceLevel,
		SetupComplexity:      gst.SetupComplexity,
		CostLevel:            gst.CostLevel,
		PlantsPerSqMeter:     gst.PlantsPerSqMeter,
		TypicalReservoirSize: gst.TypicalReservoirSize,
	}
}

func toGrowSystemTypes(raws []db.GrowSystemType) []GrowSystemTypeRes {
	list := make([]GrowSystemTypeRes, len(raws))
	for i, gst := range raws {
		list[i] = toGrowSystemTypeRes(gst)
	}
	return list
}
