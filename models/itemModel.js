const db = require('../config/db');


async function getAllItems({ onlyVisible = true } = {}) {
const q = onlyVisible ? 'WHERE is_visible = 1' : '';
const [rows] = await db.query(`SELECT mi.*, c.name as category_name FROM menu_items mi LEFT JOIN categories c ON mi.category_id = c.id ${q} ORDER BY mi.is_special DESC, mi.name`);
return rows;
}


async function getItemById(id) {
const [rows] = await db.query('SELECT * FROM menu_items WHERE id = ?', [id]);
return rows[0];
}


async function createItem(item) {
const { category_id, name, description, price, is_special = 0, is_visible = 1, image_url = null } = item;
const [res] = await db.query('INSERT INTO menu_items (category_id, name, description, price, is_special, is_visible, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)',
[category_id || null, name, description, price, is_special, is_visible, image_url]);
return res.insertId;
}


async function updateItem(id, item) {
const { category_id, name, description, price, is_special, is_visible, image_url } = item;
await db.query('UPDATE menu_items SET category_id = ?, name = ?, description = ?, price = ?, is_special = ?, is_visible = ?, image_url = ? WHERE id = ?',
[category_id || null, name, description, price, is_special, is_visible, image_url, id]);
}


async function deleteItem(id) {
await db.query('DELETE FROM menu_items WHERE id = ?', [id]);
}


async function setItemSpecial(id, is_special) {
await db.query('UPDATE menu_items SET is_special = ? WHERE id = ?', [is_special ? 1 : 0, id]);
}


async function setItemVisibility(id, is_visible) {
await db.query('UPDATE menu_items SET is_visible = ? WHERE id = ?', [is_visible ? 1 : 0, id]);
}


async function getItemsByCategory(category_id) {
const [rows] = await db.query('SELECT * FROM menu_items WHERE category_id = ? AND is_visible = 1 ORDER BY is_special DESC, name', [category_id]);
return rows;
}


module.exports = { getAllItems, getItemById, createItem, updateItem, deleteItem, setItemSpecial, setItemVisibility, getItemsByCategory };