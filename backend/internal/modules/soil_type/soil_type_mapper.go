package soiltype

import db "github.com/harshal5-dev/hydro-zen/backend/internal/db/queries"

func toSoilTypeRes(st db.SoilType) SoilTypeRes {
	return SoilTypeRes{
		ID:                st.ID,
		Name:              st.Name,
		DisplayName:       st.DisplayName,
		Description:       st.Description,
		WaterRetention:    st.WaterRetention,
		Drainage:          st.Drainage,
		PhRange:           st.PhRange,
		NutrientRetention: st.NutrientRetention,
		BestFor:           st.BestFor,
		Challenges:        st.Challenges,
		AmendmentsNeeded:  st.AmendmentsNeeded,
	}
}

func toSoilTypes(raws []db.SoilType) []SoilTypeRes {
	list := make([]SoilTypeRes, len(raws))
	for i, soilType := range raws {
		list[i] = toSoilTypeRes(soilType)
	}
	return list
}
