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


module.exports = {
	showMembershipForm,
	checkMembershipPassword,
}
