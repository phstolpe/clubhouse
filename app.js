const path = require("node:path");
const express = require('express')
const app = express()
const port = 3000
const session = require("express-session");
const passport = require("passport");

require('dotenv').config();
require("./config/passport");
const db = require("./db/pool");

app.set("views", path.join(__dirname, "views"));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(session({
	store: new (require("connect-pg-simple")(session))({
		pool: db
	}),
	secret: "cats",
	resave: false,
	saveUninitialized: false
}));
app.use(passport.session());

// app.use((req, res, next) => {
// 	console.log(req.session);
// 	console.log(req.user);
// 	next();
//
// });


const authRouter = require("./routes/authRouter");
const usersRouter = require("./routes/usersRouter");
app.use('/', authRouter);
app.use('/', usersRouter);
app.get('/', (req, res) => { res.render("home-page", { user: req.user }); });


app.use((err, req, res, next) => {
	console.log(err);
	res.status(500).send(err);
});

app.listen(port, () => {
	console.log(`Connected to port: ${port}`)
})

