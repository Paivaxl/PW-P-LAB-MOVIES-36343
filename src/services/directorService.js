const prisma = require('../models/database');

class DirectorService {
 
  async getAllDirectors() {
    const directors = await prisma.director.findMany({
      include: {
        movies: true,
      },
      orderBy: { id: 'asc' },
    });

    return directors;
  }

 
  async getDirectorById(id) {
    const director = await prisma.director.findUnique({
      where: { id: parseInt(id) },
      include: { movies: true },
    });

    if (!director) {
      throw new Error('Director não encontrado');
    }

    return director;
  }

  
  async createDirector({ name, birthYear }) {
  
    if (!name || !birthYear) {
      throw new Error('Nome e ano de nascimento são obrigatórios');
    }

    const director = await prisma.director.create({
      data: {
        name,
        birthYear: parseInt(birthYear),
      },
    });

    return director;
  }

  
  async updateDirector(id, { name, birthYear }) {
   
    const exists = await prisma.director.findUnique({
      where: { id: parseInt(id) },
    });

    if (!exists) {
      throw new Error('Director não encontrado');
    }

   
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (birthYear !== undefined) updateData.birthYear = parseInt(birthYear);

    const director = await prisma.director.update({
      where: { id: parseInt(id) },
      data: updateData,
      include: { movies: true },
    });

    return director;
  }

 
  async deleteDirector(id) {
    
    const director = await prisma.director.findUnique({
      where: { id: parseInt(id) },
      include: { movies: true },
    });

    if (!director) {
      throw new Error('Director não encontrado');
    }

   
    if (director.movies.length > 0) {
      throw new Error('Não é possível apagar director com filmes associados');
    }

    await prisma.director.delete({
      where: { id: parseInt(id) },
    });

    return { message: 'Director removido com sucesso' };
  }

 
  async getDirectorMovies(id) {
    const director = await prisma.director.findUnique({
      where: { id: parseInt(id) },
      include: { movies: true },
    });

    if (!director) {
      throw new Error('Director não encontrado');
    }

    return {
      director: {
        id: director.id,
        name: director.name,
        birthYear: director.birthYear,
      },
      movies: director.movies,
      movieCount: director.movies.length,
    };
  }
}

module.exports = new DirectorService();