package config

type Config struct {
	ServerAddress      string `env:"SERVER_ADDRESS" envDefault:":8083"`
	DatabaseURL        string `env:"DATABASE_URL,required"`
	LogLevel           string `env:"LOG_LEVEL" envDefault:"info"`
	CORSAllowedOrigins string `env:"CORS_ALLOWED_ORIGINS,required"`
}
