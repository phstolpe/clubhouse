const path = require("node:path");
const express = require('express')
const app = express()
const port = 3000
const session = require("express-session");
require('dotenv').config();

app.set("views", path.join(__dirname, "views"));
app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use(session({
//
// }));


const authRouter = require("./routes/authRouter");
const usersRouter = require("./routes/usersRouter");
app.use('/', authRouter);
app.use('/', usersRouter);
app.get('/', (req, res) => { res.redirect("/signup"); });


app.use((err, req, res, next) => {
	console.log(err);
	res.status(500).send("Oops, something went wrong");
});

app.listen(port, () => {
	console.log(`Connected to port: ${port}`)
})

