const db = require("../db/queries");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");

const strategyFunction = async (username, password, done) => {
	try {
		const rows = await db.getUserFromDBByUsername(username);
		console.log(rows);
		const user = rows[0];
		console.log(user);
		const match = await bcrypt.compare(password, user.password_hash);


		if (!user) {
			return done(null, false, { message: "Incorrect username" });
		}
		if (!match) {
			return done(null, false, { message: "Incorrect password" });
		}
		return done(null, user);
	}
	catch (err) {
		return done(err);
	}

};
const ls = new LocalStrategy(strategyFunction);

passport.serializeUser((user, done) => {
	done(null, user.id);
});
passport.deserializeUser(async (id, done) => {
	try {
		const rows = await db.getUserFromDBById(id);
		const user = rows[0];

		done(null, user);
	}
	catch (err) {
		done(err);
	}
});
passport.use(ls);
