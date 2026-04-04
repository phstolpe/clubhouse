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
	res.redirect("/");
}
function logoutUser(req, res, next) {
	req.logout((err) => {
		if (err) {
			return next(err);
		}
		res.redirect("/");
	});
}
module.exports = {
	showSignUpForm,
	showLoginForm,
	createUser,
	logoutUser,
}
