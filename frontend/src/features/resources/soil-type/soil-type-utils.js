const setSoilTypeColor = (soilType) => {
  switch (soilType.name) {
    case "sandy_loam":
      return "wheat";
    case "clay":
      return "clay";
    case "silt":
      return "sky";
    case "loam":
      return "leaf";
    case "chalky":
      return "sky-warm";
    case "peaty":
      return "clay-deep";
    default:
      return "amber";
  }
};

export const transformGetSoilTypesResponse = (response) => {
  const soilTypes = response.data.map((soilType) => {
    return {
      ...soilType,
      color: setSoilTypeColor(soilType),
    };
  });
  return {
    soilTypes,
    total: response.meta.total,
  };
};
