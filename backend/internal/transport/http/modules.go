package httptransport

import "github.com/gin-gonic/gin"

type RouteModule interface {
	RegisterPublicRoutes(*gin.RouterGroup)
	RegisterProtectedRoutes(*gin.RouterGroup)
}

func (s *Server) registerModules(api *gin.RouterGroup) {
	public := api.Group("")
	protected := api.Group("")

	for _, module := range s.modules {
		module.RegisterPublicRoutes(public)
		module.RegisterProtectedRoutes(protected)
	}
}
