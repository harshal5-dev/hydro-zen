package farmtype

import db "github.com/harshal5-dev/hydro-zen/backend/internal/db/queries"

func toFarmTypeRes(ft db.FarmType) FarmTypeRes {
	return FarmTypeRes{
		ID:                ft.ID,
		Name:              ft.Name,
		DisplayName:       ft.DisplayName,
		Description:       ft.Description,
		KeyConsiderations: ft.KeyConsiderations,
		IdealHydroSystems: ft.IdealHydroSystems,
		CommonSetupCosts:  ft.CommonSetupCosts,
	}
}

func toFarmTypes(raws []db.FarmType) []FarmTypeRes {
	list := make([]FarmTypeRes, len(raws))
	for i, farmType := range raws {
		list[i] = toFarmTypeRes(farmType)
	}
	return list
}
