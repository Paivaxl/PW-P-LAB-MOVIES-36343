const movieService = require('../services/movieService');


const getAllMovies = async (req, res) => {
  try {
    const result = await movieService.getAllMovies(req.query);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao obter filmes', details: error.message });
  }
};


const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await movieService.getMovieById(id);
    res.json(movie);
  } catch (error) {
    if (error.message === 'Filme não encontrado') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao obter filme', details: error.message });
  }
};


const createMovie = async (req, res) => {
  try {
    const movie = await movieService.createMovie(req.body);
    res.status(201).json(movie);
  } catch (error) {
    if (error.message.includes('obrigatórios') || error.message === 'Director não encontrado') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao criar filme', details: error.message });
  }
};


const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await movieService.updateMovie(id, req.body);
    res.json(movie);
  } catch (error) {
    if (error.message === 'Filme não encontrado' || error.message === 'Director não encontrado') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao atualizar filme', details: error.message });
  }
};


const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await movieService.deleteMovie(id);
    res.json(result);
  } catch (error) {
    if (error.message === 'Filme não encontrado') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao remover filme', details: error.message });
  }
};


const searchMovies = async (req, res) => {
  try {
    const result = await movieService.searchMovies(req.query);
    res.json(result);
  } catch (error) {
    if (error.message === 'Parâmetro title é obrigatório') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro na pesquisa de filmes', details: error.message });
  }
};

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
  searchMovies,
};
