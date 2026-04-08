const prisma = require('../models/database');

class MovieService {
 
  async getAllMovies({ page = 1, limit = 10, title, sort = 'id' }) {
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

  
    const where = {};
    if (title) {
      where.title = {
        contains: title,
        mode: 'insensitive', 
      };
    }

   
    const orderBy = {};
    const sortField = sort || 'id';
    orderBy[sortField] = 'asc';


    const total = await prisma.movie.count({ where });

  
    const movies = await prisma.movie.findMany({
      where,
      include: {
        director: true,
      },
      orderBy,
      skip,
      take: limitNum,
    });

    return {
      data: movies,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    };
  }

 
  async getMovieById(id) {
    const movie = await prisma.movie.findUnique({
      where: { id: parseInt(id) },
      include: { director: true },
    });

    if (!movie) {
      throw new Error('Filme não encontrado');
    }

    return movie;
  }

 
  async createMovie({ title, releaseYear, directorId }) {
    
    if (!title || !directorId) {
      throw new Error('Título e directorId são obrigatórios');
    }

    
    const director = await prisma.director.findUnique({
      where: { id: parseInt(directorId) },
    });

    if (!director) {
      throw new Error('Director não encontrado');
    }

    const movie = await prisma.movie.create({
      data: {
        title,
        releaseYear: releaseYear ? parseInt(releaseYear) : new Date().getFullYear(),
        directorId: parseInt(directorId),
      },
      include: { director: true },
    });

    return movie;
  }

 
  async updateMovie(id, { title, releaseYear, directorId }) {
    
    const exists = await prisma.movie.findUnique({
      where: { id: parseInt(id) },
    });

    if (!exists) {
      throw new Error('Filme não encontrado');
    }

  
    if (directorId) {
      const director = await prisma.director.findUnique({
        where: { id: parseInt(directorId) },
      });

      if (!director) {
        throw new Error('Director não encontrado');
      }
    }

  
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (releaseYear !== undefined) updateData.releaseYear = parseInt(releaseYear);
    if (directorId !== undefined) updateData.directorId = parseInt(directorId);

    const movie = await prisma.movie.update({
      where: { id: parseInt(id) },
      data: updateData,
      include: { director: true },
    });

    return movie;
  }

  
  async deleteMovie(id) {

    const movie = await prisma.movie.findUnique({
      where: { id: parseInt(id) },
    });

    if (!movie) {
      throw new Error('Filme não encontrado');
    }

    await prisma.movie.delete({
      where: { id: parseInt(id) },
    });

    return { message: 'Filme removido com sucesso' };
  }


  async searchMovies({ title, page = 1, limit = 10 }) {
    if (!title) {
      throw new Error('Parâmetro title é obrigatório');
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const movies = await prisma.movie.findMany({
      where: {
        title: {
          contains: title,
          mode: 'insensitive',
        },
      },
      include: { director: true },
      skip,
      take: limitNum,
    });

    const total = await prisma.movie.count({
      where: {
        title: {
          contains: title,
          mode: 'insensitive',
        },
      },
    });

    return {
      data: movies,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    };
  }
}

module.exports = new MovieService();