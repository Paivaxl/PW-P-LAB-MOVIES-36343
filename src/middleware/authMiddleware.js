const authService = require('../services/authService');

const authenticate = (req, res, next) => {
  try {
    // Obter o token do header Authorization
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Token não fornecido ou formato inválido'
      });
    }

    // Extrair o token
    const token = authHeader.substring(7); // Remove "Bearer "

    // Verificar o token
    const decoded = authService.verifyToken(token);

    // Adicionar o utilizador ao objeto de request
    req.user = decoded;

    next();
  } catch (error) {
    res.status(401).json({
      error: error.message || 'Não autorizado'
    });
  }
};

module.exports = authenticate;