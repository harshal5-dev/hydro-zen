-- name: CreateFarm :one
INSERT INTO farms (farm_type_id, name, location, total_area, area_unit, notes)
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING *;