const pool = require("./pool");

async function createUserInDB(firstName, lastName, username, password_hash) {
	await pool.query("INSERT INTO users (first_name, last_name, username, password_hash) VALUES ($1, $2, $3, $4)", [firstName, lastName, username, password_hash]);
}
module.exports = {
	createUserInDB,
}
