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

const soilTypes = [
  {
    id: "st-0001-0000-0000-000000000001",
    name: "sandy_loam",
    displayName: "Sandy Loam",
    description:
      "A balanced mix of sand, silt, and clay with a high sand content. Warms quickly in spring and drains freely — a forgiving, easy-to-work soil loved by root crops.",
    waterRetention: "medium",
    drainage: "good",
    phRange: "6.0–7.0",
    nutrientRetention: "medium",
    bestFor:
      "Root vegetables (carrots, potatoes, onions), tomatoes, peppers, and cucumbers. Great for early spring planting because it warms up fast.",
    challenges:
      "Dries out quickly in summer, so needs more frequent irrigation. Nutrients leach faster — feed little and often rather than in big doses.",
    amendmentsNeeded:
      "Add compost or aged manure each season to boost organic matter. Mulch to hold moisture. Use slow-release fertilizers to counter leaching.",
    color: "wheat",
  },
  {
    id: "st-0002-0000-0000-000000000002",
    name: "clay",
    displayName: "Clay",
    description:
      "Heavy, fine-textured soil made of tiny packed particles. Rich in nutrients and holds water well, but dense and slow to drain or warm up.",
    waterRetention: "high",
    drainage: "poor",
    phRange: "6.5–8.0",
    nutrientRetention: "high",
    bestFor:
      "Brassicas (cabbage, broccoli), beans, shallow-rooted leafy greens, and perennials that like firm anchoring.",
    challenges:
      "Compacts easily, waterlogs after rain, and bakes hard when dry. Slow to warm in spring, delaying planting. Hard to dig when wet.",
    amendmentsNeeded:
      "Add generous compost, grit, or coarse sand to open structure. Raised beds help. Avoid walking on it when wet to prevent compaction.",
    color: "clay",
  },
  {
    id: "st-0003-0000-0000-000000000003",
    name: "silt",
    displayName: "Silt",
    description:
      "Smooth, fine-grained soil that sits between sand and clay. Soft and fertile, retains moisture well, and is easy to cultivate when managed.",
    waterRetention: "high",
    drainage: "moderate",
    phRange: "6.0–7.0",
    nutrientRetention: "high",
    bestFor:
      "Moisture-loving crops like lettuce, spinach, herbs, and most vegetables. Good for shrubs and trees.",
    challenges:
      "Prone to compaction and surface crusting. Can become waterlogged and erode easily on slopes if left bare.",
    amendmentsNeeded:
      "Mix in organic matter to improve structure and prevent compaction. Mulch to protect the surface and reduce crusting.",
    color: "sky",
  },
  {
    id: "st-0004-0000-0000-000000000004",
    name: "loam",
    displayName: "Loam",
    description:
      "The ideal garden soil — an even blend of sand, silt, and clay. Drains well, holds moisture and nutrients, and is easy to work.",
    waterRetention: "medium",
    drainage: "good",
    phRange: "6.0–7.0",
    nutrientRetention: "high",
    bestFor:
      "Almost everything — the most versatile soil. Vegetables, fruits, herbs, and flowers all thrive in loam.",
    challenges:
      "Few. Maintain it with regular organic matter; otherwise it can degrade toward sand or clay over time.",
    amendmentsNeeded:
      "Top up with compost annually to keep it rich and well-structured. Light mulching to protect microbial life.",
    color: "leaf",
  },
  {
    id: "st-0005-0000-0000-000000000005",
    name: "chalky",
    displayName: "Chalky / Calcareous",
    description:
      "Alkaline, stony soil over chalk or limestone. Drains fast and is often shallow, which limits deep-rooted crops.",
    waterRetention: "low",
    drainage: "excellent",
    phRange: "7.1–8.5",
    nutrientRetention: "low",
    bestFor:
      "Alkaline-tolerant crops: spinach, cabbage, beets, and many herbs (lavender, thyme). Avoid acid-lovers like blueberries.",
    challenges:
      "High pH locks up iron and manganese, causing yellowing (chlorosis). Dries fast and is low in organic matter.",
    amendmentsNeeded:
      "Add compost to improve fertility and moisture. Use acidifying fertilizers or grow in raised beds with imported soil for sensitive crops.",
    color: "sky",
  },
  {
    id: "st-0006-0000-0000-000000000006",
    name: "peaty",
    displayName: "Peaty",
    description:
      "Dark, organic-rich soil formed in waterlogged bogs. Holds huge amounts of water and is naturally acidic and fertile.",
    waterRetention: "high",
    drainage: "poor",
    phRange: "4.0–5.5",
    nutrientRetention: "high",
    bestFor:
      "Acid-loving plants: blueberries, cranberries, rhododendrons, azaleas, and some brassicas if pH is raised.",
    challenges:
      "Very acidic, can be waterlogged, and may lack key minerals. Can shrink and blow away if drained and dried out.",
    amendmentsNeeded:
      "Lime to raise pH for most crops. Improve drainage with raised beds. Balance nutrients as peat can tie up nitrogen.",
    color: "clay",
  },
]

const fields = [
  {
    id: "fd01-0001-0000-0000-000000000001",
    farmId: "f1a2b3c4-d5e6-7890-abcd-ef1234567890",
    name: "West Tomato Patch",
    area: 5000,
    soilType: "Sandy Loam",
    soilTypeId: "st-0001-0000-0000-000000000001",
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
    soilTypeId: "st-0002-0000-0000-000000000002",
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
    soilTypeId: "st-0003-0000-0000-000000000003",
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
    soilTypeId: "st-0004-0000-0000-000000000004",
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
    soilTypeId: null,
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
    soilTypeId: null,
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
    soilTypeId: null,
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
    soilTypeId: null,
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
    soilTypeId: null,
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
    soilTypeId: "st-0001-0000-0000-000000000001",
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

export { farmTypes, farms, fields, soilTypes, stats, recentActivity }
