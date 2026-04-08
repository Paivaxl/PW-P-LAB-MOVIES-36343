const statsService = require('../services/statsService');


const getStats = async (req, res) => {
  try {
    const result = await statsService.getStats();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao obter estatísticas', details: error.message });
  }
};

module.exports = {
  getStats,
};
