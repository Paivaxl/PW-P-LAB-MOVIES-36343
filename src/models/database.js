const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  errorFormat: 'pretty',
});

// Testar conexão
prisma.$connect()
  .then(() => console.log('✅ Conectado à base de dados PostgreSQL'))
  .catch((err) => {
    console.error('❌ Erro ao conectar à base de dados:', err.message);
    process.exit(1);
  });

module.exports = prisma;

