const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de dados...');

  try {
   
    await prisma.movie.deleteMany();
    await prisma.director.deleteMany();

 
    const directors = await prisma.director.createMany({
      data: [
        { name: 'Steven Spielberg', birthYear: 1946 },
        { name: 'Christopher Nolan', birthYear: 1970 },
        { name: 'Quentin Tarantino', birthYear: 1963 },
        { name: 'David Fincher', birthYear: 1962 },
        { name: 'Martin Scorsese', birthYear: 1942 },
      ],
    });

    console.log(`${directors.count} directores criados`);

    const spielberg = await prisma.director.findFirst({ where: { name: 'Steven Spielberg' } });
    const nolan = await prisma.director.findFirst({ where: { name: 'Christopher Nolan' } });
    const tarantino = await prisma.director.findFirst({ where: { name: 'Quentin Tarantino' } });
    const fincher = await prisma.director.findFirst({ where: { name: 'David Fincher' } });
    const scorsese = await prisma.director.findFirst({ where: { name: 'Martin Scorsese' } });

  
    const movies = await prisma.movie.createMany({
      data: [
        { title: 'Jaws', releaseYear: 1975, directorId: spielberg.id },
        { title: 'E.T.', releaseYear: 1982, directorId: spielberg.id },
        { title: 'Schindler\'s List', releaseYear: 1993, directorId: spielberg.id },
        { title: 'Inception', releaseYear: 2010, directorId: nolan.id },
        { title: 'The Dark Knight', releaseYear: 2008, directorId: nolan.id },
        { title: 'Interstellar', releaseYear: 2014, directorId: nolan.id },
        { title: 'Pulp Fiction', releaseYear: 1994, directorId: tarantino.id },
        { title: 'Kill Bill', releaseYear: 2003, directorId: tarantino.id },
        { title: 'The Social Network', releaseYear: 2010, directorId: fincher.id },
        { title: 'Fight Club', releaseYear: 1999, directorId: fincher.id },
        { title: 'Taxi Driver', releaseYear: 1976, directorId: scorsese.id },
        { title: 'Goodfellas', releaseYear: 1990, directorId: scorsese.id },
      ],
    });

    console.log(` ${movies.count} filmes criados`);
    console.log('\n Seed completado com sucesso!');
  } catch (error) {
    console.error(' Erro durante seed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main();
