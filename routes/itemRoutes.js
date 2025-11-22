const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/itemController');


router.get('/', ctrl.listItems);
router.post('/', ctrl.createItem);
router.get('/:id', ctrl.getItem);
router.put('/:id', ctrl.updateItem);
router.delete('/:id', ctrl.deleteItem);


router.patch('/:id/special', ctrl.patchSpecial);
router.patch('/:id/visibility', ctrl.patchVisibility);
router.get('/category/:categoryId', ctrl.itemsByCategory);


module.exports = router;