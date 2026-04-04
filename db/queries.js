const pool = require("./pool");

async function createUserInDB(firstName, lastName, username, password_hash) {
	await pool.query("INSERT INTO users (first_name, last_name, username, password_hash) VALUES ($1, $2, $3, $4)", [firstName, lastName, username, password_hash]);
}

async function checkUserMembershipInDB(id) {
	const { rows } = await pool.query("SELECT member FROM users WHERE id = $1", [id]);
	const { member } = rows[0];
	return member;
}
async function checkUserAdminshipInDB(id) {
	const { rows } = await pool.query("SELECT admin FROM users WHERE id = $1", [id]);
	const { admin } = rows[0];
	return admin;
}

async function addMembershipToUserInDB(id) {
	await pool.query("UPDATE users SET member = TRUE WHERE id = $1", [id]);
}
async function addAdminshipToUserInDB(id) {
	await pool.query("UPDATE users SET admin = TRUE WHERE id = $1", [id]);
}
async function getUserFromDBByUsername(username) {
	const { rows } = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
	return rows;
}
async function getUserFromDBById(id) {
	const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
	return rows;
}

async function addPostToDB(content, user_id, first_name, last_name) {
	await pool.query("INSERT INTO posts (content, user_id, first_name, last_name) VALUES ($1, $2, $3, $4)", [content, user_id, first_name, last_name]);
}

async function getMessagesFromDB() {
	const { rows } = await pool.query("SELECT * FROM posts");
	return rows;
}

async function deleteMessageFromDB(id) {
	await pool.query("DELETE FROM posts WHERE id = $1", [id]);
}
module.exports = {
	createUserInDB,
	addMembershipToUserInDB,
	checkUserMembershipInDB,
	getUserFromDBByUsername,
	getUserFromDBById,
	addPostToDB,
	getMessagesFromDB,
	checkUserAdminshipInDB,
	deleteMessageFromDB,
	addAdminshipToUserInDB,
}
