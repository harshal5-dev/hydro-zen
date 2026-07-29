export const SoilTypeLevelStyles = {
  low: { color: "bg-clay", text: "text-clay", pct: 33 },
  medium: { color: "bg-wheat", text: "text-wheat", pct: 66 },
  moderate: { color: "bg-wheat", text: "text-wheat", pct: 55 },
  high: { color: "bg-leaf", text: "text-leaf", pct: 100 },
  poor: { color: "bg-clay", text: "text-clay", pct: 25 },
  good: { color: "bg-leaf", text: "text-leaf", pct: 75 },
  excellent: { color: "bg-leaf", text: "text-leaf", pct: 100 },
};

export const soilTypeMeta = {
  sandy_loam: {
    gradient: "from-wheat/25 via-wheat/10 to-transparent",
    bg: "bg-wheat/15",
    text: "text-wheat",
  },
  clay: {
    gradient: "from-clay/25 via-clay/10 to-transparent",
    bg: "bg-clay/15",
    text: "text-clay",
  },
  silt: {
    gradient: "from-sky-warm/25 via-sky-warm/10 to-transparent",
    bg: "bg-sky-warm/15",
    text: "text-sky-warm",
  },
  loam: {
    gradient: "from-leaf/25 via-leaf/10 to-transparent",
    bg: "bg-leaf/15",
    text: "text-leaf",
  },
  chalky: {
    gradient: "from-sky-warm/20 via-sky-warm/8 to-transparent",
    bg: "bg-sky-warm/15",
    text: "text-sky-warm",
  },
  peaty: {
    gradient: "from-soil/30 via-clay-deep/10 to-transparent",
    bg: "bg-soil/15",
    text: "text-clay-deep dark:text-clay",
  },
};
