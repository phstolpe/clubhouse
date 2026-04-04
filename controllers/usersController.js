const db = require("../db/queries");

async function showMembershipForm(req, res, next) {
	const result = await db.checkUserMembershipInDB(2);
	const membershipStatus = result.rows[0].member;
	console.log(membershipStatus);
	res.render("join-the-club", { membership: membershipStatus });
}


async function checkMembershipPassword(req, res, next) {
	if (req.body.password === process.env.MEMBERSHIP_SECRET) {
		await db.addMembershipToUserInDB(2);
	}
	showMembershipForm(req, res, next);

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
	res.render("home-page", { user: req.user, messages: await db.getMessagesFromDB() });
}



module.exports = {
	showMembershipForm,
	checkMembershipPassword,
	showMessageForm,
	postNewMessage,
	getMessages,
}
