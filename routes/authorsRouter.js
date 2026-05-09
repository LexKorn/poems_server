const Router = require('express');
const router = new Router();

const authorsController = require('../controllers/authorsController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, authorsController.create);
router.get('/', authMiddleware, authorsController.getAll);
router.get('/:id', authMiddleware, authorsController.getONe);
router.put('/:id', authMiddleware, authorsController.update);
router.delete('/:id', authMiddleware, authorsController.delete);

module.exports = router;