const db = require("../db/queries");

const bcrypt = require("bcryptjs");


function showSignUpForm(req, res) {
	res.render("sign-up");
}
async function createUser(req, res) {
	const hashedPassword = await bcrypt.hash(req.body.password, 10);
	await db.createUserInDB(req.body.first_name, req.body.last_name, req.body.username, hashedPassword);
	res.redirect("sign-up");
}
module.exports = {
	showSignUpForm,
	createUser,
}
