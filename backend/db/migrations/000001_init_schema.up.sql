CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE farm_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) UNIQUE NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    description VARCHAR(1000),
    key_considerations VARCHAR(1000),
    ideal_hydro_systems VARCHAR(1000),
    common_setup_costs VARCHAR(1000),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE soil_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) UNIQUE NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    description VARCHAR(1000),
    water_retention VARCHAR(20) NOT NULL,      -- low, medium, high
    drainage VARCHAR(20) NOT NULL,              -- poor, moderate, good, excellent
    ph_range VARCHAR(20),                       -- e.g. "6.0-7.0"
    nutrient_retention VARCHAR(20),             -- low, medium, high
    best_for VARCHAR(1000),
    challenges VARCHAR(1000),
    amendments_needed VARCHAR(1000),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE grow_system_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(109) UNIQUE NOT NULL,
    display_name VARCHAR(200) NOT NULL,
    description TEXT,
    how_it_works TEXT,
    water_flow_type VARCHAR(50) NOT NULL,          -- continuous, static, timed, mist
    pump_required BOOLEAN NOT NULL DEFAULT false,
    air_pump_required BOOLEAN NOT NULL DEFAULT false,
    growing_medium_needed VARCHAR(50),             -- none, minimal, required
    failure_risk VARCHAR(20) NOT NULL,             -- very_high, high, medium, low
    failure_window_hours VARCHAR(20),              -- e.g. "2-4 hours"
    ideal_crops TEXT,
    unsuitable_crops TEXT,
    maintenance_level VARCHAR(20) NOT NULL,        -- low, medium, high
    setup_complexity VARCHAR(20) NOT NULL,         -- beginner, intermediate, advanced
    cost_level VARCHAR(20) NOT NULL,               -- low, medium, high
    plants_per_sq_meter VARCHAR(20),
    typical_reservoir_size VARCHAR(50),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE crop_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) UNIQUE NOT NULL,
    display_name VARCHAR(200) NOT NULL,
    description TEXT,
    typical_ph_min DECIMAL(3,1),
    typical_ph_max DECIMAL(3,1),
    typical_ec_min DECIMAL(5,2),
    typical_ec_max DECIMAL(5,2),
    typical_ppm_min INTEGER,
    typical_ppm_max INTEGER,
    growth_duration_days INTEGER,
    temperature_range_c VARCHAR(50),
    light_hours_per_day INTEGER,
    light_requirement VARCHAR(50),
    harvest_method VARCHAR(200),
    best_systems TEXT,
    example_crops TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


CREATE TABLE farms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    farm_type_id UUID NOT NULL REFERENCES farm_types(id),
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    total_area DECIMAL(10,2),
    area_unit VARCHAR(20) DEFAULT 'sq_ft',
    notes VARCHAR(1000),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE fields (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    farm_id UUID NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    -- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    soil_type_id UUID NOT NULL REFERENCES soil_types(id),
    name VARCHAR(255) NOT NULL,
    area DECIMAL(10,2),
    area_unit VARCHAR(20) DEFAULT 'sq_ft',
    notes VARCHAR(1000),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE grow_systems (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    farm_id UUID NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    -- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    system_type_id UUID NOT NULL REFERENCES grow_system_types(id),
    name VARCHAR(255) NOT NULL,
    grow_medium VARCHAR(100),
    reservoir_volume_liters DECIMAL(10,2),
    number_of_slots INTEGER,
    location VARCHAR(255),
    notes TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE crops (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    category_id UUID NOT NULL REFERENCES crop_categories(id),
    name VARCHAR(255) NOT NULL,
    target_ph_min DECIMAL(3,1),
    target_ph_max DECIMAL(3,1),
    target_ec_min DECIMAL(5,2),
    target_ec_max DECIMAL(5,2),
    target_ppm_min INTEGER,
    target_ppm_max INTEGER,
    days_to_harvest INTEGER,
    light_hours_per_day INTEGER,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_farms_farm_type_id ON farms(farm_type_id);
CREATE INDEX idx_fields_farm_id ON fields(farm_id);
CREATE INDEX idx_fields_soil_type_id ON fields(soil_type_id);