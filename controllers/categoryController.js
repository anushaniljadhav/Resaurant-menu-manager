const Category = require('../models/categoryModel');


async function listCategories(req, res) {
try {
const rows = await Category.getAllCategories();
res.json(rows);
} catch (err) {
res.status(500).json({ error: err.message });
}
}


async function createCategory(req, res) {
try {
const id = await Category.createCategory(req.body);
res.status(201).json({ id });
} catch (err) {
res.status(500).json({ error: err.message });
}
}


async function updateCategory(req, res) {
try {
await Category.updateCategory(req.params.id, req.body);
res.json({ status: 'ok' });
} catch (err) {
res.status(500).json({ error: err.message });
}
}


async function deleteCategory(req, res) {
try {
await Category.deleteCategory(req.params.id);
res.json({ status: 'deleted' });
} catch (err) {
res.status(500).json({ error: err.message });
}
}


module.exports = { listCategories, createCategory, updateCategory, deleteCategory };