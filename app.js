const express = require('express')
const app = express()
const port = 3000

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
	res.render('sign-up')
})

app.listen(port, () => {
	console.log(`Connected to port: ${port}`)
})

