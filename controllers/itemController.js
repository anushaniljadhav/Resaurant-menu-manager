const Item = require('../models/itemModel');


async function listItems(req, res) {
	try {
		const items = await Item.getAllItems({ onlyVisible: req.query.visible !== 'false' });
		res.json(items);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
}


async function getItem(req, res) {
	try {
		const item = await Item.getItemById(req.params.id);
		if (!item) return res.status(404).json({ error: 'Item not found' });
		res.json(item);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
}


async function createItem(req, res) {
	try {
		// Expect body fields to match model (category_id, name, description, price, is_special, is_visible, image_url)
		const id = await Item.createItem(req.body);
		res.status(201).json({ id });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
}


async function updateItem(req, res) {
	try {
		await Item.updateItem(req.params.id, req.body);
		res.json({ status: 'ok' });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
}


async function deleteItem(req, res) {
	try {
		await Item.deleteItem(req.params.id);
		res.json({ status: 'deleted' });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
}


async function patchSpecial(req, res) {
	try {
		const is_special = req.body.is_special ? 1 : 0;
		await Item.setItemSpecial(req.params.id, is_special);
		res.json({ status: 'ok' });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
}


async function patchVisibility(req, res) {
	try {
		const is_visible = req.body.is_visible ? 1 : 0;
		await Item.setItemVisibility(req.params.id, is_visible);
		res.json({ status: 'ok' });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
}


async function itemsByCategory(req, res) {
	try {
		const items = await Item.getItemsByCategory(req.params.categoryId);
		res.json(items);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
}


module.exports = { listItems, getItem, createItem, updateItem, deleteItem, patchSpecial, patchVisibility, itemsByCategory };