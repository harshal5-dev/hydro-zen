package repository

import (
	"github.com/harshal5-dev/hydro-zen/backend/internal/repository/sqlc"
	"github.com/jackc/pgx/v5/pgxpool"
)

type Store interface {
	sqlc.Querier
}

type SQLStore struct {
	connPool *pgxpool.Pool
	*sqlc.Queries
}

func NewStore(connPool *pgxpool.Pool) Store {
	return &SQLStore{
		connPool: connPool,
		Queries:  sqlc.New(connPool),
	}
}

func (s *SQLStore) Close() {
	s.connPool.Close()
}
