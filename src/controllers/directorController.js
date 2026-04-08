const directorService = require('../services/directorService');


const getAllDirectors = async (req, res) => {
  try {
    const directors = await directorService.getAllDirectors();
    res.json(directors);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao obter directores', details: error.message });
  }
};


const getDirectorById = async (req, res) => {
  try {
    const { id } = req.params;
    const director = await directorService.getDirectorById(id);
    res.json(director);
  } catch (error) {
    if (error.message === 'Director não encontrado') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao obter director', details: error.message });
  }
};


const createDirector = async (req, res) => {
  try {
    const director = await directorService.createDirector(req.body);
    res.status(201).json(director);
  } catch (error) {
    if (error.message === 'Nome e ano de nascimento são obrigatórios') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao criar director', details: error.message });
  }
};


const updateDirector = async (req, res) => {
  try {
    const { id } = req.params;
    const director = await directorService.updateDirector(id, req.body);
    res.json(director);
  } catch (error) {
    if (error.message === 'Director não encontrado') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao atualizar director', details: error.message });
  }
};


const deleteDirector = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await directorService.deleteDirector(id);
    res.json(result);
  } catch (error) {
    if (error.message === 'Director não encontrado') {
      return res.status(404).json({ error: error.message });
    }
    if (error.message === 'Não é possível apagar director com filmes associados') {
      return res.status(409).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao remover director', details: error.message });
  }
};


const getDirectorMovies = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await directorService.getDirectorMovies(id);
    res.json(result);
  } catch (error) {
    if (error.message === 'Director não encontrado') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao obter filmes do director', details: error.message });
  }
};

module.exports = {
  getAllDirectors,
  getDirectorById,
  createDirector,
  updateDirector,
  deleteDirector,
  getDirectorMovies,
};
