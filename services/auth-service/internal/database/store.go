package database

import (
	db "github.com/harshal5-dev/hydro-zen/services/auth-service/internal/database/gen"
	"github.com/jackc/pgx/v5/pgxpool"
)

type Store interface {
	db.Querier
	Close()
}

type SQLStore struct {
	connPool *pgxpool.Pool
	*db.Queries
}

func NewStore(connPool *pgxpool.Pool) Store {
	return &SQLStore{
		connPool: connPool,
		Queries:  db.New(connPool),
	}
}

func (store *SQLStore) Close() {
	store.connPool.Close()
}
