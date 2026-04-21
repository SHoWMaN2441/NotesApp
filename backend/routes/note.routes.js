const router = require('express').Router();
const ctrl = require('../controllers/note.controller');

router.post('/', ctrl.createNote);
router.get('/', ctrl.getNotes);
router.patch('/:id', ctrl.updateNote);
router.delete('/:id', ctrl.deleteNote);

router.patch('/pin/:id', ctrl.togglePin);
router.patch('/archive/:id', ctrl.archiveNote);
router.patch('/restore/:id', ctrl.restoreNote);
router.post('/duplicate/:id', ctrl.duplicateNote);

router.get('/trash', ctrl.getTrash);
router.delete('/trash/clear', ctrl.clearTrash);

router.get('/recent', ctrl.recentNotes);

module.exports = router;
