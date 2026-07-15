package httptransport

import (
	"github.com/gin-gonic/gin"
	"github.com/harshal5-dev/hydro-zen/services/auth-service/internal/auth"
)

type authModule struct {
	handler *auth.AuthHandler
}

func newAuthModule(handler *auth.AuthHandler) RouteModule {
	return &authModule{handler: handler}
}

func (module *authModule) RegisterPublicRoutes(public *gin.RouterGroup) {
	authGroup := public.Group("/auth")
	authGroup.POST("/register", module.handler.Register)
	// authGroup.POST("/login", module.handler.Login)
}

func (module *authModule) RegisterProtectedRoutes(private *gin.RouterGroup) {
	// authGroup := private.Group("/auth")
	// authGroup.GET("/me", module.handler.GetCurrentUser)
}
