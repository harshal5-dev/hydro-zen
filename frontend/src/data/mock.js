const farmTypes = [
  {
    id: "1dee7bbc-5d46-4b49-becb-4bd502ca3d02",
    name: "outdoor",
    displayName: "Outdoor / Open Field",
    description:
      "Traditional open-air land for soil-based farming. Exposed to natural weather, sunlight, rainfall, and seasonal changes.",
    keyConsiderations:
      "Depends on climate zone and season. Requires irrigation system for dry periods. Pest and weed pressure is higher. Soil quality testing recommended before planting. Crop selection limited by frost dates and growing season length.",
    idealHydroSystems:
      "Drip irrigation can supplement outdoor soil. Kratky (passive hydro) possible outdoors. NFT/DWC not suitable — algae growth from sunlight, temperature fluctuations.",
    commonSetupCosts:
      "Land preparation: $50-500. Irrigation: $100-1000. Soil amendments: $30-200/season. Fencing: $200-2000.",
    icon: "sun",
    color: "amber",
  },
  {
    id: "2ee1f89f-2a73-47e6-92c7-fd04fc85e07b",
    name: "greenhouse",
    displayName: "Greenhouse / Polytunnel",
    description:
      "A covered structure with transparent walls/roof that allows natural sunlight while protecting plants from weather extremes.",
    keyConsiderations:
      "Natural light supplemented optionally with grow lights. Temperature can be moderated with vents, fans, or heaters. Extends growing season by 2-4 months. Higher humidity than outdoors — watch for fungal diseases.",
    idealHydroSystems:
      "NFT, DWC, Dutch Bucket system, Drip. Excellent for hydroponics because you get free sunlight + protection from rain and pests.",
    commonSetupCosts:
      "Structure: $500-5000 (polytunnel) to $5000-50000 (glass greenhouse). Benches/racks: $100-1000. Ventilation: $100-500. Shade cloth: $50-200.",
    icon: "building-warehouse",
    color: "emerald",
  },
  {
    id: "2943581d-2a84-4c8a-a87f-e2a8bf6b0246",
    name: "mixed",
    displayName: "Mixed (Indoor + Outdoor)",
    description:
      "A farm with both indoor controlled spaces AND outdoor growing areas. Common for diversified farms — leafy greens indoors year-round, seasonal fruiting crops outdoors.",
    keyConsiderations:
      "Manage two different environments simultaneously. Indoor for high-value, fast-turnover crops. Outdoor for larger, seasonal crops. Different pest management strategies needed for each zone.",
    idealHydroSystems:
      "All systems apply — NFT/DWC indoor for leafy greens, drip irrigation outdoor for fruiting crops, simple soil beds outside.",
    commonSetupCosts:
      "Combined costs of indoor + outdoor. Budget for both infrastructure types. Minimum viable: $2000-5000 for a small mixed setup.",
    icon: "arrows-exchange",
    color: "violet",
  },
  {
    id: "d2092d99-42bc-462d-99ed-be886d8db229",
    name: "indoor",
    displayName: "Indoor / Warehouse",
    description:
      "A fully enclosed, climate-controlled indoor space such as a warehouse, basement, or spare room. No natural light — relies entirely on artificial lighting.",
    keyConsiderations:
      "Requires full spectrum grow lights (LED panels or HPS lamps). HVAC system for temperature and humidity control. Higher electricity costs. Walls and floors should be water-resistant.",
    idealHydroSystems:
      "NFT, DWC, Aeroponics, Ebb & Flow, Drip System. All hydro systems work indoors since environment is fully controlled.",
    commonSetupCosts:
      "LED lights: $200-1000 per rack. HVAC: $300-2000. Shelving/racks: $100-500. Electrical setup: $200-1000.",
    icon: "building",
    color: "sky",
  },
]

const farms = [
  {
    id: "f1a2b3c4-d5e6-7890-abcd-ef1234567890",
    name: "Sunrise Valley Farm",
    location: "Napa Valley, CA",
    farmType: "outdoor",
    totalArea: 25000,
    areaUnit: "sq_ft",
    notes: "Main outdoor production farm with drip irrigation throughout.",
    isActive: true,
    createdAt: "2025-01-15T08:00:00Z",
    fieldCount: 4,
  },
  {
    id: "a2b3c4d5-e6f7-8901-bcde-f12345678901",
    name: "Green Haven Hydro",
    location: "Portland, OR",
    farmType: "greenhouse",
    totalArea: 5000,
    areaUnit: "sq_ft",
    notes: "Three polytunnels running NFT systems for leafy greens.",
    isActive: true,
    createdAt: "2025-02-20T10:30:00Z",
    fieldCount: 3,
  },
  {
    id: "b3c4d5e6-f7a8-9012-cdef-123456789012",
    name: "Urban Roots Indoor",
    location: "Brooklyn, NY",
    farmType: "indoor",
    totalArea: 3000,
    areaUnit: "sq_ft",
    notes: "Warehouse vertical farm with LED lighting. Specializes in microgreens and herbs.",
    isActive: true,
    createdAt: "2025-03-10T14:00:00Z",
    fieldCount: 2,
  },
  {
    id: "c4d5e6f7-a8b9-0123-defa-234567890123",
    name: "Riverside Mixed Farm",
    location: "Austin, TX",
    farmType: "mixed",
    totalArea: 15000,
    areaUnit: "sq_ft",
    notes: "Indoor hydro for lettuce + outdoor beds for tomatoes and peppers.",
    isActive: true,
    createdAt: "2025-01-28T09:15:00Z",
    fieldCount: 5,
  },
  {
    id: "d5e6f7a8-b9c0-1234-efab-345678901234",
    name: "High Desert Greens",
    location: "Santa Fe, NM",
    farmType: "greenhouse",
    totalArea: 8000,
    areaUnit: "sq_ft",
    notes: "Geodesic dome greenhouse. DWC systems for year-round lettuce production.",
    isActive: true,
    createdAt: "2025-04-05T11:00:00Z",
    fieldCount: 2,
  },
]

const fields = [
  {
    id: "fd01-0001-0000-0000-000000000001",
    farmId: "f1a2b3c4-d5e6-7890-abcd-ef1234567890",
    name: "West Tomato Patch",
    area: 5000,
    soilType: "Sandy Loam",
    isActive: true,
    cropName: "Beefsteak Tomatoes",
    status: "growing",
  },
  {
    id: "fd01-0001-0000-0000-000000000002",
    farmId: "f1a2b3c4-d5e6-7890-abcd-ef1234567890",
    name: "East Pepper Field",
    area: 6000,
    soilType: "Clay Loam",
    isActive: true,
    cropName: "Bell Peppers",
    status: "flowering",
  },
  {
    id: "fd01-0001-0000-0000-000000000003",
    farmId: "f1a2b3c4-d5e6-7890-abcd-ef1234567890",
    name: "North Herb Garden",
    area: 2000,
    soilType: "Silty Loam",
    isActive: true,
    cropName: "Basil & Cilantro",
    status: "harvested",
  },
  {
    id: "fd01-0001-0000-0000-000000000004",
    farmId: "f1a2b3c4-d5e6-7890-abcd-ef1234567890",
    name: "South Squash Bed",
    area: 4000,
    soilType: "Loam",
    isActive: false,
    cropName: null,
    status: null,
  },
  {
    id: "fd02-0002-0000-0000-000000000005",
    farmId: "a2b3c4d5-e6f7-8901-bcde-f12345678901",
    name: "NFT Rack Alpha",
    area: 800,
    soilType: null,
    isActive: true,
    cropName: "Butterhead Lettuce",
    status: "growing",
  },
  {
    id: "fd02-0002-0000-0000-000000000006",
    farmId: "a2b3c4d5-e6f7-8901-bcde-f12345678901",
    name: "NFT Rack Beta",
    area: 800,
    soilType: null,
    isActive: true,
    cropName: "Romaine Lettuce",
    status: "seeding",
  },
  {
    id: "fd02-0002-0000-0000-000000000007",
    farmId: "a2b3c4d5-e6f7-8901-bcde-f12345678901",
    name: "DWC Tank 1",
    area: 500,
    soilType: null,
    isActive: true,
    cropName: "Kale Mix",
    status: "growing",
  },
  {
    id: "fd03-0003-0000-0000-000000000008",
    farmId: "b3c4d5e6-f7a8-9012-cdef-123456789012",
    name: "Microgreen Station A",
    area: 200,
    soilType: null,
    isActive: true,
    cropName: "Sunflower Microgreens",
    status: "growing",
  },
  {
    id: "fd03-0003-0000-0000-000000000009",
    farmId: "b3c4d5e6-f7a8-9012-cdef-123456789012",
    name: "Herb Wall",
    area: 300,
    soilType: null,
    isActive: true,
    cropName: "Sweet Basil",
    status: "flowering",
  },
  {
    id: "fd04-0004-0000-0000-000000000010",
    farmId: "c4d5e6f7-a8b9-0123-defa-234567890123",
    name: "Outdoor Cucumber Trellis",
    area: 3000,
    soilType: "Sandy Loam",
    isActive: true,
    cropName: "English Cucumbers",
    status: "harvested",
  },
]

const stats = {
  totalFarms: 5,
  activeFarms: 5,
  totalFields: 10,
  activeFields: 9,
  totalArea: 56000,
  cropsInProgress: 8,
  harvestedThisMonth: 3,
  averagePh: 6.2,
  averageEc: 1.8,
}

const recentActivity = [
  {
    id: "act-001",
    type: "harvest",
    message: "Harvested 45kg of Butterhead Lettuce",
    farm: "Green Haven Hydro",
    time: "2 hours ago",
  },
  {
    id: "act-002",
    type: "plant",
    message: "Seeded new batch in NFT Rack Beta",
    farm: "Green Haven Hydro",
    time: "5 hours ago",
  },
  {
    id: "act-003",
    type: "ph",
    message: "pH adjusted to 6.0 in DWC Tank 1",
    farm: "Green Haven Hydro",
    time: "8 hours ago",
  },
  {
    id: "act-004",
    type: "status",
    message: "Bell Peppers entered flowering stage",
    farm: "Sunrise Valley Farm",
    time: "1 day ago",
  },
  {
    id: "act-005",
    type: "harvest",
    message: "Harvested 120kg of English Cucumbers",
    farm: "Riverside Mixed Farm",
    time: "2 days ago",
  },
]

export { farmTypes, farms, fields, stats, recentActivity }
