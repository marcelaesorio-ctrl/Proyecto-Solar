const AuthService = require('../services/AuthService');

class AuthController {
  constructor(authService = new AuthService()) {
    this.authService = authService;
  }

  // POST /api/login
  login = async (req, res) => {
    const { email, password } = req.body;
    const { token, usuario } = await this.authService.login(email, password);
    res.json({ token, usuario });
  };
}

module.exports = AuthController;
