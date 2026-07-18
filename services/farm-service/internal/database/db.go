package database

import (
	"context"
	"fmt"

	"github.com/jackc/pgx/v5/pgxpool"
)

func Init(dbSource string) (store Store, err error) {
	ctx := context.Background()
	connPool, err := pgxpool.New(ctx, dbSource)
	if err != nil {
		return nil, fmt.Errorf("Failed connect to database: %w", err)
	}

	if err := connPool.Ping(ctx); err != nil {
		connPool.Close()
		return nil, fmt.Errorf("Failed ping database: %w", err)
	}

	return NewStore(connPool), nil
}
