const authService = require('../services/authService');

// Signup
const signup = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password e name são obrigatórios' });
    }

    const user = await authService.signup(email, password, name);

    res.status(201).json({
      message: 'Utilizador registado com sucesso',
      data: user
    });
  } catch (error) {
    if (error.message === 'Email já está registado') {
      return res.status(409).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao registar utilizador', details: error.message });
  }
};

// Signin
const signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email e password são obrigatórios' });
    }

    const user = await authService.signin(email, password);

    res.json({
      message: 'Login realizado com sucesso',
      data: user
    });
  } catch (error) {
    if (error.message === 'Email ou password inválidos') {
      return res.status(401).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro no login', details: error.message });
  }
};

module.exports = {
  signup,
  signin
};

module.exports = { signup, signin };
