package domain

import "errors"

var (
	ErrFarmNotFound      = errors.New("farm not found")
	ErrDuplicateFarmName = errors.New("farm name already exists")
	ErrInvalidArea       = errors.New("farm: total area must be positive")
)
