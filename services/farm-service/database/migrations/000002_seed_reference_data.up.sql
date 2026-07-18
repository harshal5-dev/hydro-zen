-- ============================================================
-- HydroZen Seed Data: Farm Types & Soil Types
-- ============================================================

-- ----------------------------------------------------------
-- Farm Types (4 types)
-- ----------------------------------------------------------

INSERT INTO farm_types (name, display_name, description, key_considerations, ideal_hydro_systems, common_setup_costs) VALUES
(
    'indoor',
    'Indoor / Warehouse',
    'A fully enclosed, climate-controlled indoor space such as a warehouse, basement, or spare room. No natural light — relies entirely on artificial lighting (LED, HPS).',
    'Requires full spectrum grow lights (LED panels or HPS lamps). HVAC system for temperature and humidity control. Ventilation fans for air circulation. Higher electricity costs. Walls and floors should be water-resistant. Consider noise from pumps.',
    'NFT, DWC, Aeroponics, Ebb & Flow, Drip System. All hydro systems work indoors since environment is fully controlled.',
    'LED lights: $200-1000 per rack. HVAC: $300-2000. Shelving/racks: $100-500. Electrical setup: $200-1000.'
),
(
    'outdoor',
    'Outdoor / Open Field',
    'Traditional open-air land for soil-based farming. Exposed to natural weather, sunlight, rainfall, and seasonal changes.',
    'Depends on climate zone and season. Requires irrigation system for dry periods. Pest and weed pressure is higher. Soil quality testing recommended before planting. Crop selection limited by frost dates and growing season length.',
    'Drip irrigation can supplement outdoor soil. Kratky (passive hydro) possible outdoors. NFT/DWC not suitable — algae growth from sunlight, temperature fluctuations.',
    'Land preparation: $50-500. Irrigation: $100-1000. Soil amendments: $30-200/season. Fencing: $200-2000.'
),
(
    'greenhouse',
    'Greenhouse / Polytunnel',
    'A covered structure with transparent walls/roof that allows natural sunlight while protecting plants from weather extremes. Can be passive (solar only) or active (heated/cooled).',
    'Natural light supplemented optionally with grow lights. Temperature can be moderated with vents, fans, or heaters. Extends growing season by 2-4 months. Higher humidity than outdoors — watch for fungal diseases. Good ventilation is critical.',
    'NFT, DWC, Dutch Bucket system, Drip. Excellent for hydroponics because you get free sunlight + protection from rain and pests. Can combine soil beds and hydro systems in one structure.',
    'Structure: $500-5000 (polytunnel) to $5000-50000 (glass greenhouse). Benches/racks: $100-1000. Ventilation: $100-500. Shade cloth: $50-200.'
),
(
    'mixed',
    'Mixed (Indoor + Outdoor)',
    'A farm with both indoor controlled spaces AND outdoor growing areas. Common for diversified farms — leafy greens indoors year-round, seasonal fruiting crops outdoors.',
    'Manage two different environments simultaneously. Indoor for high-value, fast-turnover crops (lettuce, microgreens, herbs). Outdoor for larger, seasonal crops (tomatoes, peppers, squash). Different pest management strategies needed for each zone.',
    'All systems apply — NFT/DWC indoor for leafy greens, drip irrigation outdoor for fruiting crops, simple soil beds outside.',
    'Combined costs of indoor + outdoor. Budget for both infrastructure types. Minimum viable: $2000-5000 for a small mixed setup.'
);

-- ----------------------------------------------------------
-- Soil Types (6 types)
-- ----------------------------------------------------------

INSERT INTO soil_types (name, display_name, description, water_retention, drainage, ph_range, nutrient_retention, best_for, challenges, amendments_needed) VALUES
(
    'loamy',
    'Loamy Soil',
    'The ideal garden soil — a balanced mix of sand (40%), silt (40%), and clay (20%). Dark, crumbly, rich in organic matter. Holds moisture well but drains excess water. Easy to work with.',
    'medium',
    'good',
    '6.0-7.0',
    'medium',
    'Most vegetables: tomatoes, peppers, lettuce, beans, squash, cucumbers, carrots, beets. Best all-purpose soil.',
    'Can compact over time if overworked. Needs organic matter replenished annually.',
    'Add compost annually to maintain structure. Mulch to retain moisture. Cover crops in off-season.'
),
(
    'sandy',
    'Sandy Soil',
    'Gritty, loose soil with large particles. Water drains through it very quickly. Warms up fast in spring — excellent for early planting. Does not hold nutrients well.',
    'low',
    'excellent',
    '5.5-7.0',
    'low',
    'Root vegetables: carrots, potatoes, radishes, parsnips, sweet potatoes. Herbs: rosemary, thyme, lavender. Crops that need excellent drainage and loose soil for root development.',
    'Dries out quickly — needs frequent watering. Nutrients wash through (leaching). Wind erosion possible.',
    'Add compost, aged manure, and peat moss to improve water retention. Use mulch heavily. Apply fertilizer in small, frequent doses rather than all at once.'
),
(
    'clay',
    'Clay Soil',
    'Heavy soil with very fine, tightly packed particles. Holds water for long periods and is rich in minerals. Sticky when wet, hard as brick when dry. Warms up slowly in spring.',
    'high',
    'poor',
    '6.0-7.5',
    'high',
    'Brassicas: cabbage, broccoli, kale, Brussels sprouts. Rice. Some fruit trees. Crops that can handle wet feet and don''t need loose soil.',
    'Poor drainage — roots can rot (root rot). Difficult to work — heavy to dig. Compacts easily. Slow to warm up. Cracks when dry.',
    'Add gypsum to break up clay particles. Mix in coarse sand and generous compost. Raised beds are highly recommended. Avoid working when wet (causes compaction). Plant cover crops like daikon radish to break up soil.'
),
(
    'silt',
    'Silt Soil',
    'Smooth, soapy-feeling soil with medium-sized particles. More fertile than sandy soil and retains moisture better. Common near rivers and flood plains.',
    'medium-high',
    'moderate',
    '6.0-7.0',
    'medium',
    'Most leafy greens: lettuce, spinach, chard. Herbs: cilantro, parsley. Fruits: strawberries, melons.',
    'Can become compacted and form a crust on top. Susceptible to erosion by wind and water.',
    'Add organic matter to improve structure. Use mulch to prevent crusting. Avoid heavy foot traffic.'
),
(
    'sandy_loam',
    'Sandy Loam',
    'A loam variation with higher sand content (60%+). Drains well but retains some moisture. Easy to cultivate and warms up quickly.',
    'low-medium',
    'good',
    '5.5-7.0',
    'low-medium',
    'Root crops, potatoes, sweet potatoes, asparagus. Also good for early-season crops and drought-tolerant plants.',
    'May dry out faster than true loam. Needs organic matter to boost nutrient retention.',
    'Add compost and well-rotted manure. Mulch to conserve moisture. Consider drip irrigation for consistent watering.'
),
(
    'clay_loam',
    'Clay Loam',
    'A loam with higher clay content (~30%). Retains more moisture and nutrients than standard loam but drains better than pure clay.',
    'medium-high',
    'moderate',
    '6.0-7.5',
    'high',
    'Heavy feeders: corn, wheat, sunflowers. Tomatoes, pumpkins, squash. Fruit trees and berry bushes.',
    'Can still be heavy to work. May need drainage improvement in wet areas.',
    'Add organic compost and coarse sand. Raised beds help with drainage. No-till approaches work well to preserve soil structure.'
);
-- ============================================================

INSERT INTO system_types (name, display_name, description, how_it_works, water_flow_type, pump_required, air_pump_required, growing_medium_needed, failure_risk, failure_window_hours, ideal_crops, unsuitable_crops, maintenance_level, setup_complexity, cost_level, plants_per_sq_meter, typical_reservoir_size) VALUES
(
    'nft',
    'NFT (Nutrient Film Technique)',
    'A hydroponic system where a shallow stream of nutrient-rich water flows continuously through sloped channels or tubes. Plant roots dangle through holes in the channel and absorb nutrients from the thin film (1-2mm deep), while the upper portion of roots is exposed to air for oxygen.',
    'A submersible pump pushes nutrient solution from a reservoir to the high end of sloped channels (typically 1-2% grade). Solution flows as a thin film across the channel bottom and drains back to the reservoir. Roots grow into a mat along the channel floor, soaking in the film while breathing from the air gap above.',
    'continuous',
    true,
    false,
    'minimal',
    'high',
    '2-4 hours',
    'Leafy greens: lettuce (all varieties), spinach, kale, Swiss chard, arugula. Herbs: basil, cilantro, mint. Bok choy, pak choi. Best for crops with small root systems and short growing cycles.',
    'Large fruiting plants: tomatoes, peppers, cucumbers (roots clog channels). Root vegetables: carrots, potatoes. Long-season crops: root mass becomes too dense. Heavy plants: need support structures channels can''t provide.',
    'medium',
    'intermediate',
    'medium',
    '20-30',
    '50-200L per rack'
),
(
    'dwc',
    'DWC (Deep Water Culture)',
    'Plants float on styrofoam rafts on a deep tank of nutrient solution. Roots hang fully submerged in oxygenated water. Air stones connected to an air pump bubble oxygen through the solution 24/7 — this is the critical component.',
    'A deep reservoir (8-12+ inches) holds nutrient solution. Plants sit in net pots inserted into holes in a floating styrofoam raft. Air pump forces air through air stones at the bottom, creating a constant stream of fine bubbles that oxygenate the water. Water does not circulate — it''s static except for bubble movement.',
    'static',
    false,
    true,
    'minimal',
    'high',
    '4-12 hours',
    'Leafy greens: lettuce (ideal for DWC), kale, chard. Herbs: basil, mint, watercress. Bok choy. Fast-growing single-harvest crops.',
    'Root vegetables: carrots, radishes, beets (submerged roots rot). Long-season fruiting: tomatoes need root support. Multiple-harvest crops: harvesting disturbs the raft and neighboring plants.',
    'low',
    'beginner',
    'low',
    '15-25',
    '50-500L per tank'
),
(
    'ebb_flow',
    'Ebb & Flow (Flood & Drain)',
    'A tray or table filled with growing medium is periodically flooded with nutrient solution on a timer, then drains back to the reservoir. Roots get wet nutrients during flood cycles and air during drain cycles.',
    'A timer-controlled pump floods the grow tray with nutrient solution (typically 15 minutes). After pump stops, solution drains back through the same pump or a gravity drain (45-60 minutes drain). Growing medium retains moisture between floods. Cycle repeats 4-8 times per day depending on crop and temperature.',
    'timed',
    true,
    false,
    'required',
    'medium',
    '12-24 hours',
    'Fruiting crops: tomatoes, peppers, cucumbers, eggplants, strawberries. Larger plants needing root support. Ornamentals and flowers. Seed starting (entire trays of seedlings).',
    'Microgreens (get washed around during floods). Very small seeds (displaced). Root vegetables (medium gets in the way).',
    'medium',
    'intermediate',
    'medium',
    '4-10',
    '50-200L'
),
(
    'aeroponics',
    'Aeroponics (High-Pressure Mist)',
    'Roots hang suspended in complete darkness inside a sealed chamber. Nutrient solution is atomized into a fine mist (50-80 microns) and sprayed directly onto roots at programmed intervals. Maximum oxygen exposure — roots are never submerged.',
    'A high-pressure pump (80-100 PSI) forces nutrient solution through fine mist nozzles inside a dark root chamber. Roots hang freely, receiving bursts of mist (typically 3-5 seconds spray every 3-5 minutes). Excess solution drains back to reservoir. Timers and solenoids control misting cycles with precision.',
    'mist',
    true,
    false,
    'none',
    'very_high',
    '30-60 minutes',
    'Leafy greens: lettuce varieties, spinach. Herbs: basil, cilantro, dill. Strawberries. Microgreens. High-value crops where growth speed matters. Cloning/propagation (rooting cuttings).',
    'Large fruiting plants: tomatoes, squash (too heavy, no support). Root vegetables: pointless since roots are in air. Crops needing support structures.',
    'high',
    'advanced',
    'high',
    '15-25',
    '20-100L'
),
(
    'drip',
    'Drip System',
    'Nutrient solution is delivered directly to the base of each plant through small tubes and drip emitters. Can be recirculating (runoff captured and reused) or run-to-waste (excess drains away). The most common commercial hydroponic method.',
    'A pump sends nutrient solution through mainline tubing to individual drip emitters at each plant. Emitters release solution at a controlled rate (1-4 liters/hour). Timer controls drip schedule (typically 3-6 times/day for 10-30 minutes). Growing medium around plant roots retains moisture and nutrients between drips.',
    'timed',
    true,
    false,
    'required',
    'medium',
    '12-24 hours',
    'Fruiting crops: tomatoes, peppers, cucumbers, eggplants, melons, strawberries. Large plants needing individual feeding. Orchards (drip irrigation for trees). Any crop that benefits from targeted root-zone feeding.',
    'Microgreens (overkill, too much infrastructure). Very small herbs (dense planting works better in NFT). Crops where you want minimum infrastructure.',
    'medium',
    'intermediate',
    'medium',
    '3-6',
    '50-500L'
),
(
    'kratky',
    'Kratky Method (Passive Hydroponics)',
    'The simplest possible hydroponic system. No pumps, no electricity, no moving parts. Plants sit in net pots above a static reservoir. As the plant drinks, water level drops, exposing more roots to air. Set it and forget it.',
    'A container holds nutrient solution. Plant sits in a net pot suspended above the solution, with only the bottom 1/3 of roots submerged initially. As the plant consumes water over weeks, the water level naturally drops, creating an increasing air gap. Roots in the air gap absorb oxygen; roots still in water absorb nutrients. No aeration needed because the dropping water level creates the air gap.',
    'static',
    false,
    false,
    'required',
    'low',
    '24+ hours',
    'Leafy greens: lettuce (classic Kratky crop), spinach, kale. Herbs: basil, mint, cilantro. Fast-growing single-harvest crops. Educational/demonstration setups. Low-maintenance home growing.',
    'Long-season fruiting: tomatoes, peppers (solution depletes before harvest). Multiple-harvest crops: refilling disturbs the air gap. Large plants: container size impractical. Hot climates: stagnant water heats up.',
    'low',
    'beginner',
    'low',
    '4-8',
    '5-20L per container'
);

-- ============================================================
-- Seed Data: Crop Categories
-- ============================================================

INSERT INTO crop_categories (name, display_name, description, typical_ph_min, typical_ph_max, typical_ec_min, typical_ec_max, typical_ppm_min, typical_ppm_max, growth_duration_days, temperature_range_c, light_hours_per_day, light_requirement, harvest_method, best_systems, example_crops) VALUES
(
    'leafy_green',
    'Leafy Greens',
    'Fast-growing plants harvested for their edible leaves. Short crop cycles (30-60 days). Thrive in cooler temperatures. The backbone of hydroponic production — highest yield per square meter of any category.',
    5.5, 6.0, 0.8, 1.2, 400, 600, 45,
    '15-24', 14,
    'medium (12-16 hrs)',
    'Cut-and-come-again for loose leaf. Whole head harvest for head lettuce. Multiple harvests possible from same plant.',
    'NFT, DWC, Kratky, Aeroponics',
    'Bibb lettuce, Romaine, Butterhead, Spinach, Kale, Swiss chard, Arugula, Mizuna, Bok choy, Tatsoi'
),
(
    'herb',
    'Herbs',
    'Aromatic plants grown for culinary, medicinal, or tea use. High-value per gram. Most herbs are perennials — multiple harvests from one planting over months.',
    5.8, 6.4, 1.0, 1.8, 500, 900, 40,
    '18-26', 14,
    'medium-high (14-16 hrs)',
    'Selective pruning (pinch tops to encourage bushiness). Harvest outer leaves first. Never remove more than 1/3 of plant at once.',
    'NFT, DWC, Drip, Aeroponics',
    'Genovese basil, Thai basil, Cilantro, Dill, Mint, Parsley, Oregano, Thyme, Sage, Chives, Rosemary'
),
(
    'fruiting',
    'Fruiting Crops',
    'Plants that produce edible fruits after flowering. Longest growing cycle (60-120+ days). Higher nutrient demands than leafy crops. Need support structures for vines and heavy fruit.',
    5.8, 6.5, 1.8, 3.0, 900, 1500, 75,
    '18-30', 16,
    'high (14-18 hrs)',
    'Selective picking at peak ripeness. Continuous harvest over weeks/months. Color and firmness indicate readiness.',
    'Drip, Ebb & Flow, Dutch Bucket',
    'Cherry tomatoes, Beefsteak tomatoes, Bell peppers, Hot peppers, Cucumbers, Eggplants, Strawberries, Melons, Zucchini'
),
(
    'microgreen',
    'Microgreens',
    'Edible seedlings harvested at the cotyledon or first true leaf stage, typically 7-21 days after germination. Extremely nutrient-dense — up to 40x more nutrients than mature plants. Highest revenue per square foot in hydroponics.',
    5.5, 6.5, 0.4, 0.8, 200, 400, 12,
    '18-24', 12,
    'low-medium (12-14 hrs)',
    'Single harvest: cut entire tray at stem base 1-2cm above medium. Sell as live trays or cut product. Perishable — use within 5-7 days refrigerated.',
    'NFT, Ebb & Flow (shallow trays)',
    'Broccoli microgreens, Radish micros, Sunflower shoots, Pea shoots, Wheatgrass, Arugula micros, Amaranth, Beet micros, Kohlrabi micros, Cress'
),
(
    'root',
    'Root Vegetables',
    'Plants grown for their edible underground parts — roots, tubers, bulbs. Challenging in hydroponics because the edible part needs space to expand. Most successful in deep medium-based systems.',
    6.0, 6.5, 1.2, 1.8, 600, 900, 60,
    '15-25', 12,
    'medium (12-14 hrs)',
    'Single harvest: pull entire plant when root reaches desired size. Check by gently uncovering top of root. Harvest window is narrow — roots become woody if left too long.',
    'DWC (with deep media), Drip (in coco coir or sand), Ebb & Flow (deep beds)',
    'Radishes, Carrots (short varieties), Beets, Turnips, Potatoes (in deep media), Onions (green), Garlic (green)'
),
(
    'flower',
    'Edible Flowers & Ornamentals',
    'Plants grown for their flowers — either edible (culinary garnish) or ornamental (sale as cut flowers). Niche high-value market. Specific light cycles trigger flowering in many species.',
    5.5, 6.2, 1.0, 1.6, 500, 800, 55,
    '18-28', 14,
    'medium-high (12-16 hrs, photoperiod sensitive)',
    'Cut flowers at specific bloom stage (varies by species). Morning harvest for longest vase life. Immediately place in water. Some flowers are single harvest, others rebloom.',
    'Drip, Ebb & Flow, NFT (small varieties)',
    'Marigolds, Nasturtiums, Pansies, Violas, Calendula, Lavender, Chamomile, Borage, Sunflowers (dwarf varieties)'
),
(
    'grain',
    'Grains & Fodder',
    'Cereal crops grown for grain production or as animal fodder. In hydroponics, primarily grown as sprouted fodder (6-10 days) for livestock feed. Full grain production is possible but requires large scale.',
    6.0, 6.5, 0.6, 1.0, 300, 500, 10,
    '18-24', 12,
    'low (10-12 hrs, or dark for fodder)',
    'Fodder: harvest entire mat at day 7-10 when grass is 15-20cm tall. Feed entire mat (roots + greens) to animals. Grain: harvest when seed heads are dry and brown.',
    'Ebb & Flow (fodder trays), NFT (fodder channels)',
    'Barley (fodder), Wheat (fodder & grain), Oats (fodder), Rye, Corn (sprouts), Sorghum'
);