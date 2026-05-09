const Router = require('express');
const router = new Router();

const poemsController = require('../controllers/poemsController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, poemsController.createPoem);
router.get('/', authMiddleware, poemsController.getAllPoems);
router.get('/:id', authMiddleware, poemsController.getPoemById);
router.put('/:id', authMiddleware, poemsController.updatePoem);
router.delete('/:id', authMiddleware, poemsController.deletePoem);

module.exports = router;