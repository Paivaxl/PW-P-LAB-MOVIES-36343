const express = require('express');
const directorController = require('../controllers/directorController');

const router = express.Router();


router.get('/', directorController.getAllDirectors);


router.get('/:id/movies', directorController.getDirectorMovies);


router.get('/:id', directorController.getDirectorById);


router.post('/', directorController.createDirector);


router.put('/:id', directorController.updateDirector);


router.delete('/:id', directorController.deleteDirector);

module.exports = router;
