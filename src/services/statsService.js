const prisma = require('../models/database');

class StatsService {

  async getStats() {
  
    const totalMovies = await prisma.movie.count();

    // Total de directores
    const totalDirectors = await prisma.director.count();

    // Filmes por director
    const moviesByDirector = await prisma.director.findMany({
      select: {
        id: true,
        name: true,
        _count: {
          select: { movies: true },
        },
      },
    });

  
    const averageMoviesPerDirector = totalDirectors > 0 ? totalMovies / totalDirectors : 0;

   
    const topDirector = moviesByDirector.length > 0
      ? moviesByDirector.reduce((prev, current) =>
          (prev._count.movies > current._count.movies) ? prev : current
        )
      : null;

    const latestMovie = await prisma.movie.findFirst({
      orderBy: { releaseYear: 'desc' },
      include: { director: true },
    });

  
    const oldestMovie = await prisma.movie.findFirst({
      orderBy: { releaseYear: 'asc' },
      include: { director: true },
    });

    return {
      stats: {
        totalMovies,
        totalDirectors,
        averageMoviesPerDirector: parseFloat(averageMoviesPerDirector.toFixed(2)),
        topDirector: topDirector ? {
          id: topDirector.id,
          name: topDirector.name,
          movieCount: topDirector._count.movies,
        } : null,
        latestMovie: latestMovie ? {
          id: latestMovie.id,
          title: latestMovie.title,
          releaseYear: latestMovie.releaseYear,
          director: latestMovie.director.name,
        } : null,
        oldestMovie: oldestMovie ? {
          id: oldestMovie.id,
          title: oldestMovie.title,
          releaseYear: oldestMovie.releaseYear,
          director: oldestMovie.director.name,
        } : null,
      },
    };
  }
}

module.exports = new StatsService();