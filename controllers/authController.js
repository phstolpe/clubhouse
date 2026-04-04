const db = require("../db/queries");

const bcrypt = require("bcryptjs");


function showSignUpForm(req, res) {
	res.render("sign-up");
}
function showLoginForm(req, res) {
	res.render("login");
}
async function createUser(req, res) {
	const hashedPassword = await bcrypt.hash(req.body.password, 10);
	await db.createUserInDB(req.body.first_name, req.body.last_name, req.body.username, hashedPassword);
	res.redirect("/signup");
}
function loginUser(req, res) {
	res.send("logged in!");

}
module.exports = {
	showSignUpForm,
	showLoginForm,
	createUser,
	loginUser,
}
