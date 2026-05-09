const Router = require('express');
const router = new Router();

const notesController = require('../controllers/notesController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, notesController.createNote);
router.get('/', authMiddleware, notesController.getAllNotes);
router.get('/:id', authMiddleware, notesController.getNoteById);
router.put('/:id', authMiddleware, notesController.updateNote);
router.delete('/:id', authMiddleware, notesController.deleteNote);

module.exports = router;