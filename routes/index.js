const Router = require('express');
const router = new Router();

const usersRouter = require('./usersRouter');
const authorsRouter = require('./authorsRouter');
const poemsRouter = require('./poemsRouter');
const notesRouter = require('./notesRouter');

router.use('/users', usersRouter);
router.use('/authors', authorsRouter);
router.use('/poems', poemsRouter);
router.use('/notes', notesRouter);

module.exports = router;