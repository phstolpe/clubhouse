const db = require("../db/queries");

async function showMembershipForm(req, res) {
	const member = await db.checkUserMembershipInDB(req.user.id);
	res.render("join-the-club", { isMember: member });
}


async function checkMembershipOrAdminshipPassword(req, res, next) {
	if (req.body.password === process.env.MEMBERSHIP_SECRET) {
		await db.addMembershipToUserInDB(req.user.id);
	}
	if (req.body.password === process.env.ADMIN_SECRET) {
		await db.addAdminshipToUserInDB(req.user.id);
		await db.addMembershipToUserInDB(req.user.id);
	}
	showMembershipForm(req, res);

}
async function adminRemoveMessage(req, res) {
	await db.deleteMessageFromDB(req.params.id);
	getMessages(req, res);
}

function showMessageForm(req, res, next) {
	res.render("create-message");
}

async function postNewMessage(req, res, next) {
	const message = req.body.message;
	await db.addPostToDB(message, req.user.id, req.user.first_name, req.user.last_name);
	res.redirect("/");
}

async function getMessages(req, res, next) {
	const messages = await db.getMessagesFromDB();
	let member = false;
	let admin = false;
	if (req.user) {
		member = await db.checkUserMembershipInDB(req.user.id);
		admin = await db.checkUserAdminshipInDB(req.user.id);
	}
	res.render("home-page", { user: req.user || null, messages: messages, isMember: member, isAdmin: admin });
}



module.exports = {
	showMembershipForm,
	checkMembershipOrAdminshipPassword,
	showMessageForm,
	postNewMessage,
	getMessages,
	adminRemoveMessage
}
