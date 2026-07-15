package auth

type RegisterRequest struct {
	EmailID  string `json:"emailID"`
	Password string `json:"password"`
}
