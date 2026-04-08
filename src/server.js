require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/authRoutes');
const directorsRoutes = require('./routes/directorsRoutes');
const moviesRoutes = require('./routes/moviesRoutes');
const statsRoutes = require('./routes/statsRoutes');
const authenticate = require('./middleware/authMiddleware');

const app = express();


app.use(cors());
app.use(morgan('combined'));
app.use(express.json());


app.use('/auth', authRoutes);


app.get('/health', (req, res) => {
  res.json({
    message: 'API está ativa e funcionando',
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});


app.use('/directors', authenticate, directorsRoutes);
app.use('/movies', authenticate, moviesRoutes);
app.use('/stats', authenticate, statsRoutes);


app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Invalid JSON format',
      message: 'Please check your JSON syntax and ensure all property names are double-quoted'
    });
  }
  next(err);
});

app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});


app.use((err, req, res, next) => {
  console.error('❌ Erro:', err);
  res.status(500).json({ 
    error: 'Erro interno do servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`

Servidor rodando em PORT: ${PORT}           

  `);
});
